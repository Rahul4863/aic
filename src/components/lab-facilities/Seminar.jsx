"use client";

export default function Seminar() {
  return (
    <section className="conference-hall p-t-60 p-b-60">
      <div className="container">
        <div className="text-center m-b-50 m-b-xs-40">
          <div
            className="common-title m-b-0"
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="1000"
          >
            <h4 className="text-secondary fw-normal">
              AIC IIT Delhi offers fully equipped conference and seminar
              halls for conducting workshops, training sessions, startup
              showcases, investor interactions, mentoring sessions,
              conferences, and community events. The spaces are designed to
              facilitate professional engagements, knowledge exchange, and
              ecosystem-building activities, supporting startups in
              connecting with industry leaders, investors, academicians, and
              stakeholders.
            </h4>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="thumb-wrap overflow-hidden">
              <img
                src="/assets/img/thumbs/conference-hall.webp"
                alt="thumb-17"
              />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="thumb-wrap overflow-hidden">
              <img
                src="/assets/img/thumbs/seminar-hall.webp"
                alt="thumb-17"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}