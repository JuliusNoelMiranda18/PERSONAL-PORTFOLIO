import HeaderNav from "@/components/HeaderNav";
import OverviewPanel from "@/components/OverviewPanel";
import EducationSection from "@/components/EducationSection";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import AchievementsSection from "@/components/AchievementsSection";
import ConnectSection from "@/components/ConnectSection";
import ScrollToTop from "@/components/ScrollToTop";

/**
 * Home page: the overview stays pinned while the rest of the page slides over it.
 */
export default function Home() {
  return (
    <main className="bg-bg text-fg">
      <ScrollToTop />
      <HeaderNav />
      <OverviewPanel />
      <div className="curtain">
        <EducationSection />
        <ProjectsSection />
        <StackSection />
        <ExperiencesSection />
        <AchievementsSection />
        <ConnectSection />
      </div>
    </main>
  );
}
