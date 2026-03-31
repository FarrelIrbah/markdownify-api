import { signIn, signUp } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const { error, message } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 font-sans">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 text-center">
          <a href="/" className="inline-block text-xl font-bold tracking-tight">
            <span className="text-accent-light">{"{ }"}</span> Markdownify
          </a>
          <p className="mt-2 text-sm text-muted">
            Sign in to access your dashboard
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}
        {message && (
          <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
            {message}
          </div>
        )}

        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-accent"
                form="auth-form"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                minLength={6}
                className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-accent"
                form="auth-form"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <form id="auth-form" action={signIn}>
              <button
                type="submit"
                className="w-full rounded-xl bg-accent py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
              >
                Sign In
              </button>
            </form>
            <form action={signUp}>
              {/* Hidden inputs mirror the shared fields */}
              <input type="hidden" name="email" form="auth-form" />
              <input type="hidden" name="password" form="auth-form" />
              <button
                type="submit"
                className="w-full rounded-xl border border-border py-2.5 text-sm font-medium text-muted transition-all hover:border-muted-foreground hover:text-foreground hover:bg-surface"
                formAction={signUp}
              >
                Create Account
              </button>
            </form>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          By continuing, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
