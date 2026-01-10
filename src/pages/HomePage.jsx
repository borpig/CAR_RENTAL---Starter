import EventTypeSection from "../sections/EventTypeSection";
import HeroSection from "../sections/HeroSection";
import ServiceSection from "../sections/ProjectSection";
import CTASection from "../sections/CTASection";

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <ServiceSection />
      <EventTypeSection />

      {/* 3D Experience Section */}
      <CTASection />
    </div>
  );
};

export default HomePage;
