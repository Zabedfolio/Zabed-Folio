import Navbar from "@/components/Navbar";
import PricingSection from "@/components/pricing/PricingSection";

export const metadata = {
  title: "Web Development Services & Build Packages — Zabed Mahmud",
  description:
    "Fixed-scope websites, e-commerce stores, and custom SaaS web apps built for founders and businesses. Starter ($149), Business ($349), and Premium ($799+).",
};

export default function WebDevServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-6 md:pl-20">
        <PricingSection />
      </main>
    </div>
  );
}
