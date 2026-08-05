import Breadcrumb from "@/components/ui/Breadcrumb";
// import Director from "@/components/governance/Director";
// import Office from "@/components/lab-facilities/Office";
import Sisf from "@/components/Funding/Sisf";
export const metadata = {
  title: "SISF Scheme",
  description:
    "Explore the state-of-the-art lab facilities at AIC-IIT Delhi Incubation Centre, offering deep-tech startups access to advanced equipment, prototyping labs, and technical infrastructure at the IIT Delhi Sonipat campus.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Startup India Seed Fund Scheme" />
      <Sisf />
    </>
  );
}