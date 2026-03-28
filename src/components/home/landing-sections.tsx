import Image from "next/image";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { homeImages } from "@/lib/home-images";

function InsightCard({
  imageSrc,
  category,
  title,
  excerpt,
}: {
  imageSrc: string;
  category: string;
  title: string;
  excerpt: string;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[16/10] w-full bg-slate-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{category}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900">{title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{excerpt}</p>
        <span className="mt-4 text-sm font-medium text-sky-800">Read more →</span>
      </div>
    </article>
  );
}

function WhitepaperCard({
  imageSrc,
  category,
  title,
  excerpt,
  minutes,
}: {
  imageSrc: string;
  category: string;
  title: string;
  excerpt: string;
  minutes: number;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[16/10] w-full bg-slate-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{category}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900">{title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{excerpt}</p>
        <p className="mt-4 text-xs font-medium text-slate-500">{minutes} min read</p>
      </div>
    </article>
  );
}

export function HomeLandingSections({ user }: { user: User | null }) {
  return (
    <>
      {/* Hero — full-section image with left gradient for readable copy */}
      <section
        id="overview"
        className="relative min-h-[min(100svh,52rem)] overflow-hidden border-b border-slate-100"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={homeImages.heroGraphic}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
        <div
          className="absolute inset-0 z-[1] sm:via-50%"
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex min-h-[min(100svh,52rem)] max-w-7xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            {user ? (
              <div className="space-y-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-sky-800">Signed in</p>
                <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
                  Welcome back
                </h1>
                <p className="text-lg leading-relaxed text-slate-600">
                  You are authenticated with Supabase. Session cookies are shared with server components
                  and middleware.
                </p>
                <p className="font-mono text-sm text-slate-800">
                  {user.email}
                  {user.app_metadata?.provider ? (
                    <span className="mt-2 block font-sans text-slate-600">
                      Provider: {String(user.app_metadata.provider)}
                    </span>
                  ) : null}
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[2.75rem]">
                  Secure auth for modern web apps: sessions, OAuth, and Postgres-ready identity
                </h1>
                <p className="text-lg leading-relaxed text-slate-600">
                  This demo pairs Supabase Auth with the Next.js App Router—email and password, Google
                  sign-in, SSR-friendly cookies, and a dedicated OAuth callback—so your team can ship
                  faster with a pattern you can extend to real data and RLS.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/signup"
                    className="inline-flex items-center rounded-md bg-[#FF6B35] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#e85d04]"
                  >
                    Get started
                  </Link>
                  <Link
                    href="/login"
                    className="text-[15px] font-semibold text-sky-900 underline-offset-4 hover:underline"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Two-column feature + mockup */}
      <section id="feature-showcase" className="border-b border-slate-100 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="min-w-0">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Unlock server-side auth without reinventing the wheel
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-slate-600">
              Middleware keeps sessions fresh; the browser client handles sign-up, sign-in, and OAuth
              redirects; the callback route exchanges codes for cookies your Server Components trust.
            </p>
            <Link
              href="/#transform-work"
              className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-sky-800"
            >
              Learn more <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 shadow-lg">
            <Image
              src={homeImages.productMockup}
              alt="Product interface preview"
              width={1600}
              height={1200}
              className="h-auto w-full object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Transform the way you work */}
      <section id="transform-work" className="border-b border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl md:text-[2rem]">
            Transform the way you work
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Legal & compliance",
                body: "Know who is signed in on every request—foundation for audit-friendly apps and document access.",
              },
              {
                title: "Tax and accounting",
                body: "Same identity layer for internal tools: role-ready JWTs and Postgres RLS when you add tables.",
              },
              {
                title: "Engineering teams",
                body: "Official Supabase + Next.js SSR guide: one codebase for marketing pages and authenticated UX.",
              },
            ].map((card) => (
              <article
                key={card.title}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-8 shadow-sm transition hover:border-slate-300 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-600">{card.body}</p>
                <span className="mt-6 text-sm font-semibold text-sky-800">Learn more →</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent insights */}
      <section id="insights" className="border-b border-slate-100 bg-slate-50/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl md:text-[2rem]">
            Recent insights
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Placeholder stories for layout—swap copy and images for your campfire narrative.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <InsightCard
              imageSrc={homeImages.insight1}
              category="AI & technology"
              title="Why cookie-based sessions matter for the App Router"
              excerpt="Server Components do not see localStorage. Cookies bridge the browser and Node without leaking secrets to the client bundle."
            />
            <InsightCard
              imageSrc={homeImages.insight2}
              category="Security"
              title="Anon key in the browser, RLS in the database"
              excerpt="Keep the service role on the server. Let Row Level Security enforce tenant boundaries with the same user id from Auth."
            />
            <InsightCard
              imageSrc={homeImages.insight3}
              category="Developer experience"
              title="One callback route for OAuth completion"
              excerpt="PKCE and exchangeCodeForSession live in a single route handler—easy to reason about during code review."
            />
          </div>
        </div>
      </section>

      {/* Press releases */}
      <section id="press" className="border-b border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl md:text-[2rem]">
              Press releases
            </h2>
            <Link href="#" className="mt-3 inline-block text-sm font-semibold text-sky-800">
              View all
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Demo repo ships Supabase Auth + Next.js 16 reference UI",
                excerpt:
                  "Internal teams can fork the project, plug in project keys, and run a live login flow in minutes.",
                date: "Mar 15, 2025",
              },
              {
                title: "Campfire session materials published in-repo",
                excerpt:
                  "Presenter checklist and slide outline live beside the code so speakers stay aligned with the implementation.",
                date: "Mar 10, 2025",
              },
              {
                title: "Optional Python DDL helper for Postgres tables",
                excerpt:
                  "Workshop attendees can create profiles and notes tables with RLS using a single DATABASE_URL script.",
                date: "Mar 1, 2025",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-lg font-semibold leading-snug text-slate-900">{item.title}</h3>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-600">{item.excerpt}</p>
                <p className="mt-6 text-sm text-slate-500">{item.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent white papers */}
      <section id="whitepapers" className="border-b border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl md:text-[2rem]">
            Recent white papers
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <WhitepaperCard
              imageSrc={homeImages.whitepaper1}
              category="Architecture"
              title="SSR auth with Supabase and Next.js"
              excerpt="Walk through middleware, server client, browser client, and the OAuth callback in order."
              minutes={8}
            />
            <WhitepaperCard
              imageSrc={homeImages.whitepaper2}
              category="Data layer"
              title="From sign-in to Row Level Security"
              excerpt="How JWT claims become auth.uid() in Postgres policies for multi-tenant SaaS patterns."
              minutes={12}
            />
            <WhitepaperCard
              imageSrc={homeImages.whitepaper3}
              category="Operations"
              title="Keys, env files, and what never ships to the client"
              excerpt="Anon vs service role, database URLs for migrations, and safe defaults for production."
              minutes={6}
            />
          </div>
        </div>
      </section>

      {/* Pre-footer CTA — photo background */}
      <section id="cta-contact" className="relative min-h-[380px] overflow-hidden">
        <Image
          src={homeImages.ctaBackground}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/75" aria-hidden />
        <div className="relative z-10 mx-auto flex min-h-[380px] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Not finding what you&apos;re looking for?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-200">
              Connect with your team leads or swap this block for a real contact flow—button styling
              matches the reference CTA band.
            </p>
            <Link
              href="/signup"
              className="mt-8 inline-flex rounded-md bg-[#FF6B35] px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#e85d04]"
            >
              Contact sales team
            </Link>
            {!user ? (
              <p className="mt-5 text-sm text-slate-300">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-white underline-offset-2 hover:underline">
                  Sign in
                </Link>
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
