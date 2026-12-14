import Navbar from "@/components/Navbar";

export default function CaseStudyLayout({ children }) {
  return (
    <div className="relative min-h-screen text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      {children}
    </div>
  );
}
