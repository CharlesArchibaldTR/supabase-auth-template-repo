import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { SignOutButton } from "@/components/sign-out-button";

function displayName(user: User): string {
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const full =
    (typeof meta?.full_name === "string" && meta.full_name) ||
    (typeof meta?.name === "string" && meta.name) ||
    (typeof meta?.user_name === "string" && meta.user_name);
  if (full) return full;
  if (user.email) return user.email.split("@")[0] ?? user.email;
  return "Account";
}

function SearchIconButton() {
  return (
    <button
      type="button"
      aria-label="Search (demo)"
      title="Search (not wired in this demo)"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    </button>
  );
}

function GlobeIconButton() {
  return (
    <button
      type="button"
      aria-label="Language / region (demo)"
      title="Language (demo)"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    </button>
  );
}

export function SiteHeader({ user }: { user: User | null }) {
  return (
    <>
      <div className="border-b border-slate-200/90 bg-white text-[13px] text-slate-600">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-x-5 gap-y-1 px-4 py-2 sm:gap-x-6 sm:px-6 lg:px-8">
          {user ? (
            <>
              <span className="mr-auto truncate font-medium text-slate-800 sm:mr-0">
                Hi, {displayName(user)}
              </span>
              <span className="hidden text-slate-500 sm:inline">Language</span>
              <span className="hidden text-slate-300 sm:inline">|</span>
            </>
          ) : (
            <>
              <span className="hidden text-slate-500 sm:inline">Language</span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <Link href="/login" className="hover:text-slate-900">
                Sign in
              </Link>
              <span className="hidden text-slate-300 sm:inline">|</span>
            </>
          )}
          <Link href="/#cta-contact" className="hover:text-slate-900">
            Contact sales
          </Link>
          <span className="hidden text-slate-300 md:inline">|</span>
          <Link href="/presenting" className="hidden hover:text-slate-900 md:inline">
            Presenter materials
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-sm font-bold text-white shadow-sm"
              aria-hidden
            >
              S
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-slate-900">
              Auth demo
            </span>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-8 lg:gap-10 md:flex">
            <Link
              href="/#feature-showcase"
              className="text-[15px] text-slate-600 transition hover:text-slate-900"
            >
              Products
            </Link>
            <Link
              href="/#transform-work"
              className="text-[15px] text-slate-600 transition hover:text-slate-900"
            >
              Industries
            </Link>
            <Link
              href="/#insights"
              className="text-[15px] text-slate-600 transition hover:text-slate-900"
            >
              Insights
            </Link>
            <Link
              href="/#overview"
              className="text-[15px] text-slate-600 transition hover:text-slate-900"
            >
              About us
            </Link>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
            <SearchIconButton />
            <GlobeIconButton />
            {user ? (
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span
                  className="min-w-0 max-w-[10rem] truncate text-right text-[14px] font-medium text-slate-800 sm:max-w-[200px] lg:max-w-[260px]"
                  title={user.email ?? undefined}
                >
                  <span className="hidden sm:inline">{user.email}</span>
                  <span className="sm:hidden">{displayName(user)}</span>
                </span>
                <SignOutButton />
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  href="/login"
                  className="text-[15px] font-medium text-slate-700 transition hover:text-slate-900"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-md bg-[#e85d04] px-4 py-2.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#dc5808] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e85d04]"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
