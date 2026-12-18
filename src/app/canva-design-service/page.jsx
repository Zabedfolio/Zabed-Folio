import Navbar from "@/components/Navbar";
import WaitlistForm from "@/components/services/WaitlistForm";
import { HiOutlineSwatch } from "react-icons/hi2";

export const metadata = {
  title: "Canva Design Service (Waitlist) — Zabed Mahmud",
  description:
    "Carousels, post visuals and banners for founder and business brands, designed with 4 years of Canva experience. Join the waitlist.",
};

export default function CanvaDesignServicePage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 md:pl-24">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/8 shadow-xs text-xs font-mono font-bold text-[#12A36B] uppercase tracking-wider">
              <HiOutlineSwatch className="text-sm" />
              <span>Coming Soon · Waitlist</span>
            </div>

            <h1 className="font-bricolage text-[clamp(2rem,4.5vw,3.3rem)] font-extrabold tracking-tight text-[#1a1a1a] leading-[1.12]">
              Canva Design
            </h1>
            <p className="text-base sm:text-lg text-black/65 leading-relaxed">
              Carousels, post visuals and banners for founder and business brands, designed by someone with 4 years of Canva experience.
            </p>
          </div>

          <WaitlistForm service="Canva Design" />
        </div>
      </main>
    </div>
  );
}
