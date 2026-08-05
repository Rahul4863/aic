import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AosInit from "@/components/ui/AosInit";

export const metadata = {
  title: "AIC IIT Delhi: AIC IIT Delhi Sonipat Innovation Foundation",
  description:
    "Atal Incubation Centre (AIC) IIT Delhi is a leading deep-tech focused incubation centre established under the Atal Innovation Mission at IIT Delhi Sonipat Campus.",
  icons: {
    icon: "/assets/img/logo/favicon.png",
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com/" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com/"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,100..900;1,100..900&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Outfit:wght@100..900&display=swap"
          rel="stylesheet"
        />

        {/* Vendor CSS */}
        <link rel="stylesheet" href="/assets/vendor/bootstrap/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/vendor/fontawesome-pro/fontawesome.min.css" />
        {/* <link rel="stylesheet" href="/assets/vendor/animate/animate.min.css" /> */}
        <link rel="stylesheet" href="/assets/css/spacing.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />
      </head>
      <body>
        <AosInit />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
