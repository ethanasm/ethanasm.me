import type { Metadata } from "next";
import Link from "next/link";
import BrandMark from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Privacy · Ethan Smith",
  description:
    "Privacy information for ethanasm.me, with links to the privacy policies of the apps it runs.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-20 bg-[#07080a] text-[#f5f7fa]">
      <article className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <BrandMark className="w-[18px] h-[18px] text-white" />
          <span>ethanasm.me</span>
        </Link>

        <h1 className="mt-10 text-4xl font-bold tracking-tight text-white">
          Privacy
        </h1>
        <p className="mt-3 text-xs tabular-nums text-zinc-500">
          Last updated December 12, 2026
        </p>

        <div className="mt-10 space-y-8 leading-relaxed text-zinc-400">
          <section>
            <h2 className="text-lg font-semibold text-white">Apps</h2>
            <p className="mt-3">
              This page covers this website. Showbook and Vacation Price Tracker
              are separate apps, each with its own privacy policy describing what
              it collects when you sign in and use it:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                <a
                  href="https://showbook.ethanasm.me/privacy"
                  className="text-zinc-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  Showbook privacy policy
                </a>
              </li>
              <li>
                <a
                  href="https://vacation-price-tracker.ethanasm.me/privacy"
                  className="text-zinc-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  Vacation Price Tracker privacy policy
                </a>
              </li>
            </ul>
            <p className="mt-3">
              Both apps use the same Google sign-in, shown as
              &ldquo;ethanasm.me&rdquo; on Google&apos;s consent screen. Google
              shares your name, email address, and profile picture with the app
              you are signing in to. The two apps keep separate accounts, and
              signing in to one gives it no access to your data in the other.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Cookie-free traffic analytics
            </h2>
            <p className="mt-3">
              This site uses limited, cookie-free analytics to understand aggregate
              traffic. For each page view, the requested page and approximate
              country, region, and city are sent to Axiom. The location is derived
              from the network request by Cloudflare.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              What is not collected
            </h2>
            <p className="mt-3">
              IP addresses are not sent to Axiom or retained in this site&apos;s
              analytics. The analytics do not use cookies, local storage, visitor
              identifiers, browser fingerprints, advertising identifiers, or
              cross-site tracking. They cannot identify returning or unique
              visitors.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Purpose and retention
            </h2>
            <p className="mt-3">
              The data is used only to understand aggregate site traffic and
              performance. Analytics events are retained for up to 30 days. The
              data is not sold, used for advertising, or combined with activity
              from other websites.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">
              Service providers
            </h2>
            <p className="mt-3">
              Cloudflare processes network requests and derives approximate
              location information. Axiom stores the minimized analytics events.
              These providers necessarily process limited technical information
              to deliver their services under their respective privacy and data
              processing terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white">Contact</h2>
            <p className="mt-3">
              For questions about this privacy notice or the analytics data,
              contact{" "}
              <a
                href="mailto:ethan7ce@gmail.com"
                className="text-zinc-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                ethan7ce@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
