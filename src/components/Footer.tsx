import Link from "next/link";
import BrandMark from "./BrandMark";
import { SITE_LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="pb-12 pt-8 px-5 sm:px-8 lg:px-10 bg-[#040507] border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-2.5">
          <BrandMark className="w-4 h-4 text-zinc-400 shrink-0" interactive={false} />
          <p>Built with Next.js, Framer Motion, and too much coffee</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-zinc-400">
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={SITE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={SITE_LINKS.garden}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Digital Garden
          </a>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
