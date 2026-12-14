import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import UpcomingProjects from "@/components/UpcomingProjects";

export const metadata = {
  title: "Projects — Zabed Mahmud",
  description: "Explore web development projects and digital solutions created by Zabed Mahmud.",
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-6 md:pl-16">
        <Projects />
        <UpcomingProjects />
      </main>
    </div>
  );
}
