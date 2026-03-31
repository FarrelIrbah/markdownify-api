import * as cheerio from "cheerio";
import TurndownService from "turndown";
import { supabase } from "@/lib/supabase";

// Force dynamic — every request hits the handler at runtime
export const dynamic = "force-dynamic";

/**
 * POST /api/v1/scrape
 *
 * Accepts { url: string } and returns clean Markdown extracted from
 * the target page's main content.
 */
export async function POST(request: Request) {
  try {
    // ── 1. Authenticate via API key ─────────────────────────────
    const authHeader = request.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return Response.json(
        { success: false, error: "Missing or malformed Authorization header. Expected: Bearer YOUR_API_KEY" },
        { status: 401 },
      );
    }

    const apiKey = authHeader.slice(7); // strip "Bearer "

    const { data: keyRecord, error: keyError } = await supabase
      .from("api_keys")
      .select("id, status, credits_remaining")
      .eq("api_key", apiKey)
      .single();

    if (keyError || !keyRecord) {
      return Response.json(
        { success: false, error: "Invalid API key." },
        { status: 401 },
      );
    }

    if (keyRecord.status !== "active") {
      return Response.json(
        { success: false, error: "API key has been revoked." },
        { status: 403 },
      );
    }

    if (keyRecord.credits_remaining <= 0) {
      return Response.json(
        { success: false, error: "No credits remaining. Please upgrade your plan." },
        { status: 403 },
      );
    }

    // ── 2. Parse & validate request body ──────────────────────────
    const body = await request.json().catch(() => null);

    if (!body || typeof body.url !== "string") {
      return Response.json(
        { success: false, error: "Missing or invalid `url` in request body." },
        { status: 400 },
      );
    }

    let targetUrl: URL;
    try {
      targetUrl = new URL(body.url);
    } catch {
      return Response.json(
        { success: false, error: "Invalid URL format." },
        { status: 400 },
      );
    }

    // Only allow http(s) schemes
    if (!["http:", "https:"].includes(targetUrl.protocol)) {
      return Response.json(
        { success: false, error: "URL must use http or https protocol." },
        { status: 400 },
      );
    }

    // ── 2. Fetch the target page ──────────────────────────────────
    const response = await fetch(targetUrl.href, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
          "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(15_000), // 15 s timeout
    });

    if (!response.ok) {
      return Response.json(
        {
          success: false,
          error: `Failed to fetch URL. Upstream returned ${response.status}.`,
        },
        { status: 502 },
      );
    }

    const html = await response.text();

    // ── 3. Clean the DOM with Cheerio ──────────────────────────────
    const $ = cheerio.load(html);

    // Strip noisy elements
    $("script, style, nav, footer, header, aside, iframe, noscript, svg").remove();
    // Remove common ad / cookie containers
    $("[class*='ad-'], [class*='cookie'], [id*='ad-'], [id*='cookie']").remove();

    // Extract title before converting
    const title = $("title").first().text().trim() || $("h1").first().text().trim() || null;

    // Get the cleaned HTML (body content only, if available)
    const cleanedHtml = $("body").length ? $("body").html() : $.html();

    if (!cleanedHtml || cleanedHtml.trim().length === 0) {
      return Response.json(
        {
          success: false,
          error: "Could not extract readable content from the page.",
        },
        { status: 422 },
      );
    }

    // ── 4. Convert cleaned HTML → Markdown ────────────────────────
    const turndown = new TurndownService({
      headingStyle: "atx",
      codeBlockStyle: "fenced",
      bulletListMarker: "-",
    });

    const markdown = turndown.turndown(cleanedHtml);

    // ── 5. Build response ─────────────────────────────────────────
    const jsonResponse = Response.json(
      {
        success: true,
        data: {
          title,
          url: targetUrl.href,
          markdown,
        },
      },
      { status: 200 },
    );

    // ── 6. Fire-and-forget: decrement credits & log usage ────────
    // These run asynchronously — we don't await them so the
    // response is returned immediately.
    supabase
      .from("api_keys")
      .update({ credits_remaining: keyRecord.credits_remaining - 1 })
      .eq("id", keyRecord.id)
      .then(({ error }) => {
        if (error) console.error("[scrape] Failed to decrement credits:", error);
      });

    supabase
      .from("api_logs")
      .insert({
        api_key_id: keyRecord.id,
        target_url: targetUrl.href,
        status_code: 200,
      })
      .then(({ error }) => {
        if (error) console.error("[scrape] Failed to insert log:", error);
      });

    return jsonResponse;
  } catch (error) {
    console.error("[scrape] Unhandled error:", error);

    const message =
      error instanceof Error ? error.message : "Internal server error.";

    return Response.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
