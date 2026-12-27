import Link from "next/link";
import { LuArrowRight, LuSearchCheck, LuHammer } from "react-icons/lu";

export default function ServiceFitFilter() {
  return (
    <section
      aria-label="Is this for you?"
      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
    >
      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#02B980]/10 text-[#02B980]">
            <LuSearchCheck className="h-4.5 w-4.5" />
          </span>
          <h3 className="font-bricolage text-lg font-extrabold text-[#1a1a1a]">
            Not sure what&apos;s broken yet?
          </h3>
          <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
            Start with a free 15-minute video audit to see your top 3 speed or UX issues, or book a $129 Production Health Check for a full written fix plan.
          </p>
        </div>

        <Link
          href="/free-audit"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F8A5A] hover:text-[#02B980] transition"
        >
          <span>Get a Free 15-min Audit</span>
          <LuArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/[0.06] text-[#1a1a1a]">
            <LuHammer className="h-4.5 w-4.5" />
          </span>
          <h3 className="font-bricolage text-lg font-extrabold text-[#1a1a1a]">
            Site is too old or built on a rigid template?
          </h3>
          <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
            If patchwork fixes won&apos;t solve it, move to a clean, fast custom Next.js build with fixed scope, clear milestones, and full code ownership.
          </p>
        </div>

        <Link
          href="/web-dev-services"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a1a1a] hover:text-[#02B980] transition"
        >
          <span>See Build packages</span>
          <LuArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
