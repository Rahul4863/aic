export default function FlagShip() {
  return (
    <section className="flagship-event py-5 bg-light">
      <div className="container">
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
          <div className="row g-0 align-items-center">
            {/* Left */}
            <div className="col-lg-7 px-5">
              <div className="d-flex mb-5">
                <div className="event-icon me-4">
                  <i className="fa-solid fa-calendar-days"></i>
                </div>
                <div>
                  <small className="text-uppercase fw-bold text-secondary letter-space">
                    Event Name
                  </small>
                  <h1 className="fw-bold mt-2 event-title">
                    Sonipat Startup Summit 4.0
                  </h1>
                </div>
              </div>

              <div className="d-flex mb-4">
                <div className="event-icon me-4">
                  <i className="fa-solid fa-calendar"></i>
                </div>
                <div>
                  <small className="text-uppercase fw-bold text-secondary letter-space">
                    Date
                  </small>
                  <h4 className="mt-2">
                    12<sup>th</sup> – 13<sup>th</sup> February 2026
                  </h4>
                </div>
              </div>

              <div className="d-flex mb-5">
                <div className="event-icon me-4">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <small className="text-uppercase fw-bold text-secondary letter-space">
                    Venue
                  </small>
                  <h5 className="mt-2 lh-base">
                    AIC IIT Delhi
                    <br />
                    IIT Delhi Technopark (I-Tec)
                    <br />
                    Sonipat, Haryana
                  </h5>
                </div>
              </div>

              <a className="e-primary-btn has-icon" href="#!">
                Know More
                <span className="icon-wrap">
                  <span className="icon">
                    <i className="fa-regular fa-arrow-right"></i>
                    <i className="fa-regular fa-arrow-right"></i>
                  </span>
                </span>
              </a>
            </div>

            {/* Right */}
            <div className="col-lg-5">
              <div className="position-relative event-image">
                <span className="badge bg-primary rounded-pill px-4 py-3 position-absolute top-0 end-0 m-4">
                  <i className="fa-solid fa-star me-2"></i>
                  Upcoming Event
                </span>

                <img
                  src="/assets/img/flagship.png"
                  className="img-fluid w-100"
                  alt="Sonipat Startup Summit 4.0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}