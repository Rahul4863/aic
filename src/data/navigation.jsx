export const mainMenu = [
  { label: "Home", href: "/" },
  {
    label: "AIC IIT Delhi",
    href: "#!",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Governance", href: "/governance" },
      { label: "AIC IIT Delhi Team", href: "/aic-iit-delhi-team" },
      { label: "Career", href: "#!" },
    ],
  },
  {
    label: "Facilities",
    href: "#!",
    children: [
      { label: "Lab Facilities", href: "/lab-facilities" },
      { label: "Office space", href: "/office-space" },
      { label: "Co-work space", href: "/cowork-space" },
      { label: "Conference/Seminar Hall", href: "/conference-seminar-hall" },
    ],
  },
  {
    label: "Portfolio",
    href: "#!",
    children: [
      { label: "Incubated Startups", href: "#!" },
      { label: "Mentor Network", href: "#!" },
    ],
  },
  {
    label: "Initiatives",
    href: "#!",
    children: [
      { label: "CSR Program", href: "/csr-program" },
      { label: "Pre-Incubation Program", href: "#" },
    ],
  },
  {
    label: "Funding Opportunities",
    href: "#!",
    children: [
      { label: "SISF Scheme", href: "/sisf-scheme" },
      { label: "Startup Haryana Connect", href: "/#" },
      {
        label: "Future Grants & Government Schemes",
        href: "#",
      },
    ],
  },
  {
    label: "Events",
    href: "#!",
    children: [
      { label: "Flagship Event", href: "/flagship-event" },
      { label: "Workshop/Training Programs", href: "/workshop-training-program" },
    ],
  },
  {
    label: "Tender",
    href: "#!",
    children: [
      {
        label: "Mini AI Lab Tendor",
        href: "http://aic-iitd.in/wp-content/uploads/2025/09/AIC-MINI-AI-LAB-Tender.pdf",
        external: true,
      },
      {
        label: "UV-VIS Tendor",
        href: "https://www.aic-iitd.in/wp-content/themes/aic/assets/pdf/AIC_UV_spectrophotometer_Tender.pdf",
        external: true,
      },
    ],
  },
];

export const applyLink =
  "https://docs.google.com/forms/d/e/1FAIpQLScA2hq3Dtf19DFSijwTWm0yvukbrn6NRM4Yy2yc-l53XPVBZA/viewform";
