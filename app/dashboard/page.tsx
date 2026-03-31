import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { supabase as supabaseAdmin } from "@/lib/supabase";
import { generateApiKey, signOut } from "./actions";
import CopyButton from "./CopyButton";

export default async function DashboardPage() {
  // ── Auth check ──────────────────────────────────────────────
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // ── Fetch API key ───────────────────────────────────────────
  const { data: keyRecord } = await supabaseAdmin
    .from("api_keys")
    .select("id, api_key, status, credits_remaining, created_at")
    .eq("user_email", user.email!)
    .limit(1)
    .single();

  return (
    <div className="min-h-screen font-sans">
      {/* ── Topbar ───────────────────────────────────────────── */}
      <nav className="flex items-center justify-between border-b border-border px-6 py-4">
        <a href="/" className="text-lg font-bold tracking-tight">
          <span className="text-accent-light">{"{ }"}</span> Markdownify
        </a>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted">{user.email}</span>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-all hover:bg-surface hover:text-foreground"
            >
              Sign Out
            </button>
          </form>
        </div>
      </nav>

      {/* ── Dashboard Content ────────────────────────────────── */}
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted">
          Manage your API key and monitor usage.
        </p>

        <div className="mt-10">
          {keyRecord ? (
            /* ── Key exists ─────────────────────────────────── */
            <div className="space-y-6">
              {/* API Key Card */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
                    Your API Key
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      keyRecord.status === "active"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        keyRecord.status === "active"
                          ? "bg-emerald-400"
                          : "bg-red-400"
                      }`}
                    />
                    {keyRecord.status}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <code className="flex-1 rounded-lg bg-surface border border-border px-4 py-2.5 font-mono text-sm text-foreground overflow-x-auto">
                    {keyRecord.api_key}
                  </code>
                  <CopyButton text={keyRecord.api_key} />
                </div>
              </div>

              {/* Usage Stats */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                    Credits Remaining
                  </p>
                  <p className="text-3xl font-bold tracking-tight">
                    {keyRecord.credits_remaining.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                    Created
                  </p>
                  <p className="text-lg font-medium">
                    {new Date(keyRecord.created_at).toLocaleDateString(
                      "en-US",
                      {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      },
                    )}
                  </p>
                </div>
              </div>

              {/* Quick Start */}
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
                  Quick Start
                </h2>
                <pre className="overflow-x-auto rounded-lg bg-surface border border-border p-4 text-sm font-mono leading-relaxed">
                  <code>
                    <span className="text-emerald-400">curl</span>
                    <span> -X POST \{"\n"}</span>
                    <span>{"  "}https://api.markdownify.dev/api/v1/scrape \{"\n"}</span>
                    <span>{"  "}-H </span>
                    <span className="text-sky-300">{`"Authorization: Bearer ${keyRecord.api_key.slice(0, 20)}..."`}</span>
                    <span> \{"\n"}</span>
                    <span>{"  "}-H </span>
                    <span className="text-sky-300">{`"Content-Type: application/json"`}</span>
                    <span> \{"\n"}</span>
                    <span>{"  "}-d </span>
                    <span className="text-sky-300">{`'{"url": "https://example.com"}'`}</span>
                  </code>
                </pre>
              </div>
            </div>
          ) : (
            /* ── No key yet ─────────────────────────────────── */
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent-light"
                >
                  <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4" />
                </svg>
              </div>
              <h2 className="mb-2 text-lg font-semibold">No API key yet</h2>
              <p className="mb-6 max-w-xs text-sm text-muted">
                Generate your free API key to start converting web pages to
                clean Markdown. You&apos;ll get 1,000 credits to start.
              </p>
              <form action={generateApiKey}>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
                >
                  Generate My API Key
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
