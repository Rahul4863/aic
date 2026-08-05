const csrPartners = [
  {
    thumb: "assets/img/partner/bharat-safety.png",
    partner: "assets/img/partner/honda.png",
    alt: "thumb-17",
    link: "#!",
  },
  {
    thumb: "assets/img/partner/bharat-byte.png",
    partner: "assets/img/partner/cadence.png",
    alt: "thumb-17",
    link: "#!",
  },
];

export default function Csr() {
  return (
    <section className="csr-program p-t-80 p-b-80">
      <div className="container">
        <div className="row justify-content-center">
          {csrPartners.map((item, index) => (
            <div className="col-lg-5 col-md-6 col-sm-12 col-12" key={index}>
              <a href={item.link} className="service-card overflow-hidden text-center">
                <img src={item.thumb} alt={item.alt} />
                <div className="csr-partner">
                  <span className="text">Project Partner</span>
                  <span className="arrow">
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </span>
                  <img src={item.partner} alt={item.alt} />
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}