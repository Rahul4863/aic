const rowOne = [
  "a-capital.png",
  "angels-network.png",
  "anthill.png",
  "bior.png",
  "bizdateup.png",
  "caphatch.png",
  "ivycap.png",
  "keiretsu-forum.png",
  "masters-union.png",
  "ministry-of-micro.png",
  "realtime-angel-fund.png",
  "ministry-of-msme.png",
];

const rowTwo = [
  "caret-capital.png",
  "circulus.png",
  "delhi-metro.png",
  "fieldking.png",
  "indian-healthcare.png",
  "indicorn-angels.png",
  "mount-tech.png",
  "pedalstart.png",
  "soonicorn.png",
  "transition.png",
  "valleynxt.png",
  "zeca-capital.png",
];

export default function MajorPartners() {
  return (
    <section className="major-partners p-t-80 p-b-80 p-b-lg-120 p-b-md-100 p-b-xs-80">
      <div className="container">
        <div
          className="partners-title"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="1000"
        >
          <span></span>
          <h3>Investment Partners</h3>
          <span></span>
        </div>
        <div className="row p-t-40">
          <div className="col-xl-12">
            <div className="partner-marquee">
              <div className="partner-marquee-layout">
                {rowOne.map((logo) => (
                  <div className="partner-1" key={logo}>
                    <img alt="partner-logo" src={`/assets/img/partner/${logo}`} />
                  </div>
                ))}
              </div>
              <div className="partner-marquee-layout">
                {rowTwo.map((logo) => (
                  <div className="partner-1" key={logo}>
                    <img alt="partner-logo" src={`/assets/img/partner/${logo}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
