import Link from "next/link";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Governance", href: "/governance" },
  { label: "AIC IIT Delhi Team", href: "/aic-iit-delhi-team" },
  { label: "Career", href: "#!" },
  { label: "Contact Us", href: "/contact" },
];

const facilityLinks = [
  { label: "Lab Facilities", href: "/lab-facilities" },
  { label: "Office space", href: "/office-space" },
  { label: "Co-work space", href: "/cowork-space" },
  { label: "Conference/Seminar Hall", href: "/conference-seminar-hall" },
];

export default function Footer() {
  return (
    <footer
      className="footer-section p-t-60 white-footer"
      style={{ backgroundImage: "url(/assets/img/bg/footer_banner.webp)" }}
    >
      <div className="container">
        <div className="row justify-content-between row-gap-md-5 row-gap-4 p-b-170">
          <div className="col-xl-3 col-lg-8 col-md-7">
            <div className="footer-widget">
              <div className="about-widget">
                <div className="footer-logo">
                  <Link href="/" className="rounded-2 bg-white d-inline-block p-2">
                    <img alt="logo" src="/assets/img/logo/logo.png" />
                  </Link>
                </div>
                <div className="text">
                  <p>
                    Empowering entrepreneurs to transform breakthrough ideas
                    into scalable, sustainable, and globally competitive
                    ventures.
                  </p>
                </div>
                <div className="social-links">
                  <a href="https://facebook.com/" target="_blank" rel="noreferrer">
                    <i className="fab fa-facebook-f"></i>
                  </a>{" "}
                  <a href="https://twitter.com/" target="_blank" rel="noreferrer">
                    <i className="fab fa-x-twitter"></i>
                  </a>{" "}
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fab fa-instagram"></i>
                  </a>{" "}
                  <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-5">
            <div className="footer-widget">
              <h3 className="w-title">Quick Links</h3>
              <ul>
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-5">
            <div className="footer-widget">
              <h3 className="w-title">Facilities</h3>
              <ul>
                {facilityLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-xl-4 col-lg-4 col-md-5">
            <div className="footer-widget">
              <h3 className="w-title">Get in Touch</h3>
              <div className="get-in-touch">
                <a className="phone" href="tel:+917496959613">
                  <div className="icon">
                    <i className="fa-solid fa-phone-arrow-up-right"></i>
                  </div>
                  <div className="text w-75">
                    <h6>Phone</h6>
                    <p>+91-7496959613</p>
                  </div>
                </a>
                <a className="email" href="mailto:info@aic-iitd.in">
                  <div className="icon">
                    <i className="fa-solid fa-paper-plane"></i>
                  </div>
                  <div className="text w-75">
                    <h6>Email</h6>
                    <p>info@aic-iitd.in</p>
                  </div>
                </a>
                <a className="footer-address" href="#!">
                  <div className="icon">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div className="text w-75">
                    <h6>Address</h6>
                    <p>
                      Regd. Off. 2nd Floor, I-TEC Technopark, IIT Delhi
                      Sonipat Campus, Rajiv Gandhi Education City, Sonipat,
                      Haryana - 131029
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom-3">
        <div className="footer-bottom-layout-2">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} AIC IIT Delhi. All Rights
            Reserved.
          </div>
          <div className="footer-bottom-menu">
            <ul>
              <li>
                <Link href="#!">Terms & Condition</Link>
              </li>
              <li>
                <Link href="#!">Privacy Policy</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
