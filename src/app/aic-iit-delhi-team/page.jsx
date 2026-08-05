import Breadcrumb from "@/components/ui/Breadcrumb";
import Team from "@/components/aic-iit-delhi-team/Team";
export const metadata = {
  title: "Our Team | AIC IIT Delhi",
  description:
    "Meet the dedicated team at AIC IIT Delhi driving innovation, startup incubation, and entrepreneurship. Connect with the experts, mentors, and professionals supporting deep-tech startups and founders.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="AIC IIT Delhi Team" />
      <Team />
    </>
  );
}
