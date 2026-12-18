import Navbar from "@/components/Navbar";
import WaitlistForm from "@/components/services/WaitlistForm";
import { HiOutlinePencilSquare } from "react-icons/hi2";

export const metadata = {
  title: "LinkedIn Ghostwriting Service (Waitlist) — Zabed Mahmud",
  description:
    "Posts written in your voice for founders and growing businesses, built to start client conversations. Join the waitlist.",
};

export default function GhostwritingServicePage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 md:pl-24">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/8 shadow-xs text-xs font-mono font-bold text-[#12A36B] uppercase tracking-wider">
              <HiOutlinePencilSquare className="text-sm" />
              <span>Coming Soon · Waitlist</span>
            </div>

            <h1 className="font-bricolage text-[clamp(2rem,4.5vw,3.3rem)] font-extrabold tracking-tight text-[#1a1a1a] leading-[1.12]">
              LinkedIn Ghostwriting
            </h1>
            <p className="text-base sm:text-lg text-black/65 leading-relaxed">
              Posts written in your voice for founders and growing businesses, built to start client conversations.
            </p>
          </div>

          <WaitlistForm service="LinkedIn Ghostwriting" />
        </div>
      </main>
    </div>
  );
}
