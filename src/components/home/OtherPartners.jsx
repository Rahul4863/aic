const partners = [
  { logo: "government-of-india.png", label: "Supported by" },
  { logo: "startup-haryana.png", label: "Supported by" },
  { logo: "dpiit.png", label: "Supported by" },
  { logo: "honda.png", label: "Project Partner" },
  { logo: "cadence.png", label: "Project Partner" },
  { logo: "delhi-metro.png", label: "Technology Partner" },
  { logo: "st.png", label: "Technology Partner" },
  { logo: "fieldking.png", label: "Industry Partner" },
  { logo: "hs-foundation.png", label: "Ecosystem Partner" },
  { logo: "ideabaaz.png", label: "Ecosystem Partner" },
];

export default function OtherPartners() {
  return (
    <section className="other-partners p-t-80 p-b-80 bg-light">
      <div className="container">
        <div
          className="partners-title"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="1000"
        >
          <span></span>
          <h3>Our Partners</h3>
          <span></span>
        </div>
        <div className="row p-t-40 row-cols-1 row-cols-sm-1 row-cols-lg-5 row-cols-md-2 justify-content-center">
          {partners.map((partner) => (
            <div className="col" key={partner.logo}>
              <div className="card card-body border-0 bg-white shadow text-center mb-4">
                <img alt="partner-logo" src={`/assets/img/partner/${partner.logo}`} />
                <h6 className="mb-0 mt-4 bg-light p-2 rounded-2 fw-medium">
                  {partner.label}
                </h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
