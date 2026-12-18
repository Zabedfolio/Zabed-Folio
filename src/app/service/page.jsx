import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";

export const metadata = {
  title: "Services — Zabed Mahmud",
  description:
    "Explore Build packages, Fix & Optimize engineering, monthly Care Plans, and upcoming LinkedIn Ghostwriting and Canva Design services.",
};

export default function ServicePage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 md:pl-20">
        <ServicesSection standalone />
      </main>
    </div>
  );
}
