import Breadcrumb from "@/components/ui/Breadcrumb";
import Director from "@/components/governance/Director";
export const metadata = {
  title: "Governance | AIC IIT Delhi",
  description:
    "Explore the governance structure of AIC-IIT Delhi Incubation Centre, including its Board of Directors and the institutional oversight from IIT Delhi and FITT that guides its mission to nurture deep-tech startups.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Governance" />
      <Director />
    </>
  );
}
