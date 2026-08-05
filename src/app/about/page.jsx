import Breadcrumb from "@/components/ui/Breadcrumb";
import AboutIntro from "@/components/about/AboutIntro";
import OurHistory from "@/components/about/OurHistory";
import AboutAchievements from "@/components/about/AboutAchievements";
import Newsletter from "@/components/home/Newsletter";

export const metadata = {
  title: "About Us | AIC IIT Delhi",
  description:
    "Learn about AIC-IIT Delhi Incubation Centre, IIT Delhi, and FITT — the institutions behind AIC IIT Delhi's mission to nurture deep-tech startups.",
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Who We Are" />
      <AboutIntro />
      <OurHistory />
      <AboutAchievements />
      <Newsletter />
    </>
  );
}
