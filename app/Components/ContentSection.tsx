import ServiceSection from "@/app/Components/ServiceSection";
import AboutSection from "@/app/Components/AboutSection";
import OurTeam from "@/app/Components/OurTeam";
import BeforeAfterSection from "@/app/Components/BeforeAfterSection";

export default function ContentSection() {
  return (
    <>
      <OurTeam />
      <BeforeAfterSection />
      <ServiceSection />
      <AboutSection />
    </>
  );
}
