import Breadcrumb from "@/components/ui/Breadcrumb";
// import FlagShip from "@/components/Events/FlagShip";
import Csr from "@/components/Initatives/Csr";
export const metadata = {
  title: "CSR Program",
  description:
    "Explore the state-of-the-art lab facilities at AIC-IIT Delhi Incubation Centre, offering deep-tech startups access to advanced equipment, prototyping labs, and technical infrastructure at the IIT Delhi Sonipat campus.",
};
export default function AboutPage() {
  return (
    <>
      <Breadcrumb title="CSR Program" />
      <Csr />
    </>
  );
}
