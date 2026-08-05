"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const sectors = [
  { title: "Technical Textile", image: "/assets/img/sector/textile.jpg" },
  { title: "Semiconductor", image: "/assets/img/sector/semiconductor.jpg" },
  { title: "Energy, Sustainability", image: "/assets/img/sector/energy.webp" },
  { title: "Manufacturing", image: "/assets/img/sector/manufacturing.jpg" },
  { title: "Transportation", image: "/assets/img/sector/transportaion.jpg" },
  { title: "Health Tech", image: "/assets/img/sector/health-tech.jpg" },
  { title: "Robotics/AI/ ML", image: "/assets/img/sector/robotics.jpg" },
  { title: "Sports Tech", image: "/assets/img/sector/sports.jpg" },
  { title: "Defence & Aerospace", image: "/assets/img/sector/defence.jpg" },
  { title: "Agri Tech", image: "/assets/img/sector/agri.png" },
];

export default function FocusSectors() {
  return (
    <section
      className="what-we-do-section-2"
      style={{ backgroundImage: "url(/assets/img/bg/what-we-do-bg-2.webp)" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-xl-12">
            <div className="section-top-3">
              <div className="left">
                <div
                  className="common-title text-start"
                  data-aos="fade-up"
                  data-aos-delay="400"
                  data-aos-duration="1000"
                >
                  <h2>Innovation Across Our Focus Sectors</h2>
                </div>
              </div>
              <div
                className="right"
                data-aos="fade-up"
                data-aos-delay="600"
                data-aos-duration="1000"
              >
                <p>
                  Being a sector-agnostic incubator, we welcome disruptive
                  ideas from every domain and enable founders to innovate,
                  validate, and scale through our comprehensive support
                  ecosystem.
                </p>
                <a className="service-btn e-primary-btn has-icon" href="/contact">
                  Contact With Us{" "}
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
        <div className="row">
          <div className="col-xl-12">
            <div
              className="whatwedo-slider-active"
              data-aos="fade-up"
              data-aos-delay="800"
              data-aos-duration="1000"
            >
              <Swiper
                modules={[Navigation, Pagination]}
                slidesPerView={4}
                spaceBetween={24}
                navigation={{
                  prevEl: ".whatwedo-button-prev",
                  nextEl: ".whatwedo-button-next",
                }}
                pagination={{ el: ".whatwedo-pagination", clickable: true }}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  576: { slidesPerView: 2 },
                  992: { slidesPerView: 3 },
                  1200: { slidesPerView: 4 },
                }}
                className="swiper"
              >
                {sectors.map((sector) => (
                  <SwiperSlide key={sector.title}>
                    <div className="we-do-card">
                      <div className="card-content">
                        <h5>{sector.title}</h5>
                      </div>
                      <div className="card-thumb">
                        {/* Hidden SVG clip-path definition (CSS already targets #w-mask-image) */}
                        <svg className="clippy">
                          <defs>
                            <clipPath id="w-mask-image">
                              <path d="M94.208 5.66961L19.4714 50.3601C7.39412 57.582 0 70.6187 0 84.6905V542.872H499.787V138.759C499.787 124.827 492.537 111.898 480.65 104.631L319.1 5.87191C312.818 2.0319 305.599 0 298.236 0H114.737C107.507 0 100.413 1.95932 94.208 5.66961Z" />
                            </clipPath>
                          </defs>
                        </svg>
                        <img alt="thumb" src={sector.image} />
                        <a className="circled-btn" href="/portfolio">
                          <div className="icon">
                            <i className="fa-regular fa-arrow-right"></i>
                          </div>
                        </a>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="whatwedo-slider-bottom">
                <div className="whatwedo-navigation">
                  <div className="whatwedo-button-prev">
                    <i className="fa-regular fa-arrow-left"></i>
                  </div>
                  <div className="whatwedo-button-next">
                    <i className="fa-regular fa-arrow-right"></i>
                  </div>
                </div>
                <div className="whatwedo-pagination-wrap">
                  <div className="whatwedo-pagination"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="shape">
        <img alt="shape" src="/assets/img/shapes/shape-29.webp" />
      </div>
    </section>
  );
}