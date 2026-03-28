import Link from "next/link";

function LogoMark() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-xs font-bold text-white shadow-sm"
        aria-hidden
      >
        S
      </span>
      <span className="text-sm font-semibold tracking-tight text-white">Auth demo</span>
    </Link>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-5">
      <span className="sr-only">Social (demo placeholders)</span>
      <a
        href="https://www.facebook.com"
        className="text-slate-400 transition hover:text-white"
        rel="noopener noreferrer"
        target="_blank"
        aria-label="Facebook (demo)"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
      <a
        href="https://x.com"
        className="text-slate-400 transition hover:text-white"
        rel="noopener noreferrer"
        target="_blank"
        aria-label="X (demo)"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href="https://www.linkedin.com"
        className="text-slate-400 transition hover:text-white"
        rel="noopener noreferrer"
        target="_blank"
        aria-label="LinkedIn (demo)"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="text-slate-200" style={{ backgroundColor: "#052C24" }}>
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          <div>
            <p className="text-sm font-semibold text-white">Products</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#feature-showcase" className="text-slate-400 hover:text-white">
                  Platform overview
                </Link>
              </li>
              <li>
                <Link href="/#transform-work" className="text-slate-400 hover:text-white">
                  Use cases
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-400 hover:text-white">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Research &amp; resources</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#insights" className="text-slate-400 hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/#whitepapers" className="text-slate-400 hover:text-white">
                  White papers
                </Link>
              </li>
              <li>
                <Link href="/presenting" className="text-slate-400 hover:text-white">
                  Presenter materials
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Solutions</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  className="text-slate-400 hover:text-white"
                  href="https://supabase.com/docs/guides/auth"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Supabase Auth
                </a>
              </li>
              <li>
                <a
                  className="text-slate-400 hover:text-white"
                  href="https://nextjs.org/docs"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Next.js docs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Foundation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#press" className="text-slate-400 hover:text-white">
                  News
                </Link>
              </li>
              <li>
                <span className="text-slate-500">Campfire demo build</span>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#overview" className="text-slate-400 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-slate-400 hover:text-white">
                  Create account
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Connect</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.linkedin.com"
                  className="text-slate-400 hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  className="text-slate-400 hover:text-white"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  X
                </a>
              </li>
              <li>
                <Link href="/#cta-contact" className="text-slate-400 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 py-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <LogoMark />
              <p className="text-xs text-slate-500">© {new Date().getFullYear()} Auth demo — presentation use.</p>
            </div>
            <nav
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 lg:justify-center"
              aria-label="Legal"
            >
              <Link href="#" className="hover:text-white">
                Cookie policy
              </Link>
              <Link href="#" className="hover:text-white">
                Privacy statement
              </Link>
              <Link href="#" className="hover:text-white">
                Terms of use
              </Link>
              <Link href="#" className="hover:text-white">
                Copyright
              </Link>
            </nav>
            <div className="lg:pl-4">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
