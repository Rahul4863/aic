"use client";

import { useState } from "react";

const services = [
  "Fostering Startup Innovation",
  "Empowering Entrepreneurs",
  "Backed by AIM, NITI Aayog",
  "Driving Technology Ventures",
];

export default function VideoSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section
        className="dust-recycling-section"
        style={{ backgroundImage: "url(/assets/img/bg/video.webp)" }}
      >
        <div className="container">
          <div className="row justify-content-center align-items-xl-start align-items-center">
            <div className="col-lg-10 col-12 order-2 order-lg-1">
              <div
                className="dust-recycle-card"
                data-aos="fade-up"
                data-aos-delay="200"
                data-aos-duration="1000"
              >
                <div className="dust-recycle-top">
                  <h5>AIC-IIT Delhi Incubation Centre</h5>
                  <p className="mt-3 mb-4 text-white">
                    AIC-IIT Delhi Incubation Centre is the trademark and
                    brand name of the Atal Incubation Centre established at
                    I-TEC Technopark, IIT Delhi Sonipat Campus, Sonipat
                    (Haryana). It is one among the several Atal Incubation
                    Centres established across the country and funded by the
                    Atal Innovation Mission (AIM), set up by NITI Aayog,
                    Government of India.
                  </p>
                  <div className="services-4">
                    {services.map((service) => (
                      <div className="service-2" key={service}>
                        <i className="fa-light fa-badge-check"></i>
                        <p>{service}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-2 order-1 order-lg-2 m-b-md-60 m-b-xs-60"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1000"
            >
              <div className="btn-layer">
                <a
                  className="play-btn"
                  href="#!"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsVideoOpen(true);
                  }}
                >
                  <i className="fa-solid fa-play"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isVideoOpen && (
        <div
          className="video-modal-overlay"
          onClick={() => setIsVideoOpen(false)}
        >
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="video-modal-close"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
            >
              <i className="fa-regular fa-xmark"></i>
            </button>
            {/* TODO: replace with the actual AIC IIT Delhi video URL (original source had href="#!") */}
            <iframe
              src="about:blank"
              title="AIC IIT Delhi"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
