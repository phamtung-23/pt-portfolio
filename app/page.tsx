import Footer2 from "@/components/ui/ footer2";
import Carousel from "@/components/ui/carousel";
import CodeProfile from "@/components/ui/codeprofile";
import CarouselCards from "@/components/ui/enhanced-carousel";
import Hero5 from "@/components/ui/hero5";
import MagicContainer from "@/components/ui/magiccard";
import Marquee from "@/components/ui/marquee";
import OrbitingSkills from "@/components/ui/orbiting";
import Portfolio from "@/components/ui/portfolio";
import GlowCard from "@/components/ui/spotlight-card";
import TeamMemberSection from "@/components/ui/teammember";
import Testimonial from "@/components/ui/testimonial";
import Videotext from "@/components/ui/video-text";

export default function Home() {
  return (
    <>
      <div>
        <Portfolio />
      </div>
      <div>
        <OrbitingSkills />
      </div>
      <div>
        <Videotext />
      </div>
      <div>
        <Carousel />
      </div>
      <div>
        <CarouselCards />
      </div>
      <div>
        <Hero5 />
      </div>
      <div>
        <Testimonial />
      </div>
      <div>
        <TeamMemberSection />
      </div>
      <div>
        <Footer2 />
      </div>
    </>
  );
}
