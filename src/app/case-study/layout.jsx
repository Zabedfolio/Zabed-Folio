import Navbar from "@/components/Navbar";

export default function CaseStudyLayout({ children }) {
  return (
    <div className="relative min-h-screen bg-white text-[#1a1a1a]">
      <Navbar />
      <div className="pt-16 md:pt-0 md:pl-16">{children}</div>
    </div>
  );
}
