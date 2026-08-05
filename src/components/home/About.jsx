const benefits = [
  "Innovation-Driven Startup Support",
  "Strategic Business Mentorship",
  "IIT Delhi Research Collaboration",
  "Funding & Investment Opportunities",
  "State-of-the-Art Infrastructure",
];

export default function About() {
  return (
    <section className="why-us-section-2 p-t-100 p-t-xs-80 p-b-5 p-b-xs-80">
      <div className="container">
        <div className="row align-items-center p-b-80">
          <div className="col-xl-6">
            <div
              className="thumb px-lg-5"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="1000"
            >
              <div className="thumb-1">
                <img alt="thumb-1" src="/assets/img/thumbs/about1.webp" />
                <div className="s-shape">
                  <img alt="shape-1" src="/assets/img/shapes/shape-14.webp" />
                </div>
              </div>
              <div className="thumb-2">
                <img alt="thumb-2" src="/assets/img/thumbs/about2.webp" />
              </div>
              <div className="thumb-3">
                <div className="shape-wrapped-thumb">
                  <img alt="thumb-3" src="/assets/img/thumbs/about3.webp" />
                  {/* <div className="experience-shape">
                    <img alt="thumb-3" src="/assets/img/aic-icon.png" />
                  </div> */}
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6">
            <div
              className="why-us-content"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1000"
            >
              <div className="common-subtitle">
                <img alt="icon-2" src="/assets/img/icons/icon-2.svg" />{" "}
                <span>Who We Are</span>
              </div>
              <div className="common-title text-start">
                <h2>About Atal Incubation Centre (AIC) IIT Delhi</h2>
              </div>
              <div className="text">
                <p>
                  Atal Incubation Centre (AIC) IIT Delhi is a leading
                  deep-tech focused incubation centre established under the
                  Atal Innovation Mission at I-TEC Technopark, IIT Delhi
                  Sonipat Campus, Sonipat (Haryana). AIC IIT Delhi is
                  committed to nurturing high-impact, scalable and
                  innovation-driven startups by providing structured
                  incubation support, access to research ecosystem, industry
                  networks, and strategic mentorship.
                </p>
              </div>
              <div className="benefits">
                <ul>
                  {benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
              <div className="annual-donation-wrap">
                <div className="blog-btn">
                  <a className="e-primary-btn has-icon" href="/about">
                    Explore More{" "}
                    <span className="icon-wrap">
                      <span className="icon">
                        <i className="fa-regular fa-arrow-right"></i>
                        <i className="fa-regular fa-arrow-right"></i>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="why-us-section-2-bg">
        <div className="left-img">
          <img alt="bg" src="/assets/img/bg/who-we-are-bg.webp" />
        </div>
        <div className="right-img">
          <img alt="bg" src="/assets/img/bg/why-us-bg.webp" />
        </div>
      </div>
    </section>
  );
}
