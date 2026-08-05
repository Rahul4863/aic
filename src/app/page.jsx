import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Achievements from "@/components/home/Achievements";
import FocusSectors from "@/components/home/FocusSectors";
import StartupProducts from "@/components/home/StartupProducts";
import HowWeAddValue from "@/components/home/HowWeAddValue";
import FlowChart from "@/components/home/FlowChart";
import VideoSection from "@/components/home/VideoSection";
import OtherPartners from "@/components/home/OtherPartners";
import MajorPartners from "@/components/home/MajorPartners";
import StartupJourney from "@/components/home/StartupJourney";
import LatestBlog from "@/components/home/LatestBlog";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Achievements />
      <FocusSectors />
      <StartupProducts />
      <HowWeAddValue />
      <FlowChart />
      <VideoSection />
      <OtherPartners />
      <MajorPartners />
      <StartupJourney />
      <LatestBlog />
      <Newsletter />
    </>
  );
}
