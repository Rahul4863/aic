import Breadcrumb from "@/components/ui/Breadcrumb";
// import Director from "@/components/governance/Director";
import Lab from "@/components/lab-facilities/Lab";
export const metadata = {
  title: "Lab Facilities | AIC IIT Delhi",
  description:
    "Explore the state-of-the-art lab facilities at AIC-IIT Delhi Incubation Centre, offering deep-tech startups access to advanced equipment, prototyping labs, and technical infrastructure at the IIT Delhi Sonipat campus.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Lab Facilities" />
      <Lab />
    </>
  );
}
