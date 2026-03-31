export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-border backdrop-blur-xl bg-background/80">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">
            <span className="text-accent-light">{"{ }"}</span>{" "}
            <span>Markdownify</span>
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <a href="#how-it-works" className="text-muted hover:text-foreground transition-colors">
            How it Works
          </a>
          <a href="#pricing" className="text-muted hover:text-foreground transition-colors">
            Pricing
          </a>
          <a
            href="/login"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
          >
            Get API Key
          </a>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center overflow-hidden">
        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow orb */}
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-accent/10 blur-[120px]" />

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Now in public beta
          </div>

          <h1 className="text-5xl font-bold tracking-tight leading-[1.1] sm:text-6xl md:text-7xl glow-text">
            Markdownify{" "}
            <span className="bg-gradient-to-r from-accent-light to-purple-400 bg-clip-text text-transparent">
              API
            </span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Convert any noisy web page into clean, LLM-ready Markdown instantly.
          </p>

          <div className="flex flex-col items-center gap-4 pt-4 sm:flex-row">
            <a
              href="/login"
              className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-8 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/25 hover:-translate-y-0.5"
            >
              Get API Key
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#code-example"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-8 text-sm font-medium text-muted transition-all hover:border-muted-foreground hover:text-foreground hover:bg-surface"
            >
              View Example
            </a>
          </div>
        </div>
      </section>

      <div className="gradient-line mx-auto w-full max-w-xl" />

      {/* ── How it Works ───────────────────────────────────────── */}
      <section id="how-it-works" className="px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">
              How it Works
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              From noisy HTML to clean Markdown
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted leading-relaxed">
              Raw web pages are full of navigation bars, ads, popups, and tracking scripts.
              LLMs choke on all that noise. Markdownify strips it away and returns
              only the content that matters.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {/* Step 1 */}
            <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/40 hover:bg-card-hover">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-light font-mono text-sm font-bold">
                01
              </div>
              <h3 className="mb-2 text-lg font-semibold">Send a URL</h3>
              <p className="text-sm leading-relaxed text-muted">
                POST any web page URL to our API endpoint with your API key in the
                Authorization header.
              </p>
            </div>

            {/* Step 2 */}
            <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/40 hover:bg-card-hover">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-light font-mono text-sm font-bold">
                02
              </div>
              <h3 className="mb-2 text-lg font-semibold">We extract &amp; clean</h3>
              <p className="text-sm leading-relaxed text-muted">
                Our engine fetches the page, strips ads, navs, and scripts, then
                isolates the main article content using Mozilla&apos;s Readability.
              </p>
            </div>

            {/* Step 3 */}
            <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/40 hover:bg-card-hover">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-light font-mono text-sm font-bold">
                03
              </div>
              <h3 className="mb-2 text-lg font-semibold">Get Markdown back</h3>
              <p className="text-sm leading-relaxed text-muted">
                Receive clean, structured Markdown ready to feed directly into your
                LLM pipeline — GPT, Claude, Gemini, or any model.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="gradient-line mx-auto w-full max-w-xl" />

      {/* ── Code Example ───────────────────────────────────────── */}
      <section id="code-example" className="px-6 py-28">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">
              Try it out
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              One API call. Clean Markdown.
            </h2>
          </div>

          {/* Request */}
          <div className="glow rounded-2xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border px-5 py-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-xs text-muted">Request</span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-relaxed font-mono">
              <code>
                <span className="text-emerald-400">curl</span>
                <span className="text-foreground"> -X POST \{"\n"}</span>
                <span className="text-foreground">{"  "}</span>
                <span className="text-amber-300">https://api.markdownify.dev/api/v1/scrape</span>
                <span className="text-foreground"> \{"\n"}</span>
                <span className="text-foreground">{"  "}-H </span>
                <span className="text-sky-300">{`"Content-Type: application/json"`}</span>
                <span className="text-foreground"> \{"\n"}</span>
                <span className="text-foreground">{"  "}-H </span>
                <span className="text-sky-300">{`"Authorization: Bearer mk_your_api_key"`}</span>
                <span className="text-foreground"> \{"\n"}</span>
                <span className="text-foreground">{"  "}-d </span>
                <span className="text-sky-300">{`'{"url": "https://example.com/blog/article"}'`}</span>
              </code>
            </pre>
          </div>

          {/* Response */}
          <div className="mt-6 rounded-2xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border px-5 py-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-xs text-muted">Response · 200 OK</span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-relaxed font-mono">
              <code>
                <span className="text-muted-foreground">{"{"}</span>
                {"\n"}
                <span className="text-foreground">{"  "}</span>
                <span className="text-sky-300">{`"success"`}</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-emerald-400">true</span>
                <span className="text-muted-foreground">,</span>
                {"\n"}
                <span className="text-foreground">{"  "}</span>
                <span className="text-sky-300">{`"data"`}</span>
                <span className="text-muted-foreground">{": {"}</span>
                {"\n"}
                <span className="text-foreground">{"    "}</span>
                <span className="text-sky-300">{`"title"`}</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-amber-300">{`"How Transformers Changed NLP"`}</span>
                <span className="text-muted-foreground">,</span>
                {"\n"}
                <span className="text-foreground">{"    "}</span>
                <span className="text-sky-300">{`"url"`}</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-amber-300">{`"https://example.com/blog/article"`}</span>
                <span className="text-muted-foreground">,</span>
                {"\n"}
                <span className="text-foreground">{"    "}</span>
                <span className="text-sky-300">{`"markdown"`}</span>
                <span className="text-muted-foreground">: </span>
                <span className="text-amber-300">{`"# How Transformers Changed NLP\\n\\nThe introduction of..."`}</span>
                {"\n"}
                <span className="text-foreground">{"  "}</span>
                <span className="text-muted-foreground">{"}"}</span>
                {"\n"}
                <span className="text-muted-foreground">{"}"}</span>
              </code>
            </pre>
          </div>
        </div>
      </section>

      <div className="gradient-line mx-auto w-full max-w-xl" />

      {/* ── Pricing ────────────────────────────────────────────── */}
      <section id="pricing" className="px-6 py-28">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">
              Pricing
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-muted">
              Start free. Scale when you&apos;re ready.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Hobby */}
            <div className="flex flex-col rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/30">
              <p className="text-sm font-semibold uppercase tracking-widest text-muted mb-1">
                Hobby
              </p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold tracking-tight">$0</span>
                <span className="text-muted text-sm">/month</span>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-8">
                Perfect for prototyping and personal projects.
              </p>
              <ul className="mb-8 flex flex-col gap-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>1,000 requests included</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>Standard rate limits</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>Community support</span>
                </li>
              </ul>
              <a
                href="/login"
                className="mt-auto flex h-11 items-center justify-center rounded-xl border border-border text-sm font-medium transition-all hover:bg-surface hover:border-muted-foreground"
              >
                Get Started Free
              </a>
            </div>

            {/* Pro */}
            <div className="relative flex flex-col rounded-2xl border border-accent/50 bg-card p-8 glow transition-all">
              <div className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-white">
                Popular
              </div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent-light mb-1">
                Pro
              </p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold tracking-tight">$10</span>
                <span className="text-muted text-sm">/10,000 URLs</span>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-8">
                For production workloads and growing teams.
              </p>
              <ul className="mb-8 flex flex-col gap-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>10,000 requests per purchase</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>Priority rate limits</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>Email support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span>Usage analytics dashboard</span>
                </li>
              </ul>
              <a
                href="/login"
                className="mt-auto flex h-11 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
              >
                Upgrade to Pro
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="gradient-line mx-auto w-full max-w-xl" />

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center text-xs text-muted-foreground">
        <span>
          <span className="text-accent-light font-medium">{"{ }"}</span>{" "}
          Markdownify
        </span>
        <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  );
}

/* ── Shared icons ───────────────────────────────────────── */
function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-emerald-400"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
