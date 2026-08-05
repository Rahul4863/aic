import Breadcrumb from "@/components/ui/Breadcrumb";
// import CoWork from "@/components/lab-facilities/CoWork";
import Seminar from "@/components/lab-facilities/Seminar";
export const metadata = {
  title: "Conference/Seminar Hall | AIC IIT Delhi",
  description:
    "Explore the state-of-the-art lab facilities at AIC-IIT Delhi Incubation Centre, offering deep-tech startups access to advanced equipment, prototyping labs, and technical infrastructure at the IIT Delhi Sonipat campus.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Conference/Seminar Hall" />
      <Seminar />
    </>
  );
}
