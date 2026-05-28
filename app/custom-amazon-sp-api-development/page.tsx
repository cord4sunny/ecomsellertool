import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogosMarquee from "@/components/LogosMarquee";
import StatsInfographic from "@/components/StatsInfographic";
import ServicesSection from "@/components/ServicesSection";
import ArchitectureInfographic from "@/components/ArchitectureInfographic";
import AIAgentsSection from "@/components/AIAgentsSection";
import ProcessTimeline from "@/components/ProcessTimeline";
import ClientStoriesSection from "@/components/ClientStoriesSection";
import FinalCTA from "@/components/FinalCTA";

export default function CustomAmazonSpApiDevelopmentPage() {
    return (
        <>
            <Navbar />
            <main className="pt-14 sm:pt-[58px]">
                <HeroSection />

                <LogosMarquee />

                <StatsInfographic />

                <ServicesSection />

                <ArchitectureInfographic />

                <AIAgentsSection />

                <ProcessTimeline />

                <ClientStoriesSection />

                <FinalCTA />
            </main>
        </>
    );
}
