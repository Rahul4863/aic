import Breadcrumb from "@/components/ui/Breadcrumb";
// import FlagShip from "@/components/Events/FlagShip";
import WorkShop from "@/components/Events/WorkShop";
export const metadata = {
  title: "Worshop Program",
  description:
    "Explore the state-of-the-art lab facilities at AIC-IIT Delhi Incubation Centre, offering deep-tech startups access to advanced equipment, prototyping labs, and technical infrastructure at the IIT Delhi Sonipat campus.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="Workshop/Training Programs"/>
      <WorkShop />
    </>
  );
}
