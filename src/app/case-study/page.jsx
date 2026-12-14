import CaseStudiesSection from "@/components/CaseStudiesSection";

export const metadata = {
  title: "Case Studies — Zabed Mahmud",
  description: "Research-led product stories, system architecture, and deep-dives across featured projects by Zabed Mahmud.",
};

export default function CaseStudyPage() {
  return (
    <main className="min-h-screen bg-[#eeeeee]">
      <CaseStudiesSection />
    </main>
  );
}
