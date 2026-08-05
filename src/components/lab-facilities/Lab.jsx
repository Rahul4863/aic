"use client";
const labs = [
  {
    image: "/assets/img/thumbs/workshop.webp",
    alt: "thumb-15",
    title: "Workshop Lab",
  },
  {
    image: "/assets/img/thumbs/makerspace-lab.webp",
    alt: "thumb-15",
    title: "Makerspace Lab",
  },
  {
    image: "/assets/img/thumbs/biotech-lab.webp",
    alt: "thumb-15",
    title: "BioTech Lab",
  },
  {
    image: "/assets/img/thumbs/mini-ai-lab.webp",
    alt: "thumb-15",
    title: "Mini AI Lab",
  },
];
export default function Lab() {
  return (
    <section className="lab-facilities p-t-80 p-b-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-top-5 m-b-20 align-items-center">
              <div className="left">
                <div
                  className="common-title text-start"
                  data-aos="fade-up"
                  data-aos-delay="400"
                  data-aos-duration="1000"
                >
                  <h2>Laboratory &amp; Prototyping Facilities</h2>
                </div>
              </div>
              <div
                className="right"
                data-aos="fade-up"
                data-aos-delay="600"
                data-aos-duration="1000"
              >
                <p>
                  At AIC IIT Delhi, we provide state-of-the-art laboratory and
                  prototyping infrastructure to support startups, innovators,
                  researchers, and entrepreneurs in transforming ideas into
                  scalable solutions. Our facilities are designed to enable
                  product development, rapid prototyping, testing,
                  experimentation, and innovation across multiple deep-tech
                  domains.
                </p>
              </div>
            </div>
          </div>

          {labs.map((lab) => (
            <div className="col-lg-3" key={lab.title}>
              <div className="project-card">
                <div className="thumb">
                  <a href="#!">
                    <img src={lab.image} alt={lab.alt} />
                  </a>
                  <div className="content">
                    <h5>{lab.title}</h5>
                    <a href="#!" className="arrow-btn">
                      <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}