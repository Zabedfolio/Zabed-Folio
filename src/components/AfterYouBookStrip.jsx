import { LuCalendar, LuFileText, LuRocket } from "react-icons/lu";

const STEPS = [
  {
    step: "01",
    icon: LuCalendar,
    title: "We talk (30 min)",
    description:
      "Show me your store, app, or idea. No sales pressure—just clarity on what's needed.",
  },
  {
    step: "02",
    icon: LuFileText,
    title: "You get a clear plan",
    description:
      "Fixed scope, timeline, and exact price in writing before any work begins.",
  },
  {
    step: "03",
    icon: LuRocket,
    title: "I build or fix it",
    description:
      "You test and approve everything on a live staging link before it goes to production.",
  },
];

export default function AfterYouBookStrip() {
  return (
    <section
      aria-label="What happens after you book"
      className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="space-y-1">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#02B980]">
          What Happens Next
        </p>
        <h2 className="font-bricolage text-xl sm:text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
          What happens after you book
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="rounded-2xl border border-black/8 bg-[#f8faf9] p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#02B980]/12 text-[#02B980]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-bold text-black/35">
                  {item.step}
                </span>
              </div>
              <h3 className="font-bricolage text-base font-extrabold text-[#1a1a1a]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-black/65 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
