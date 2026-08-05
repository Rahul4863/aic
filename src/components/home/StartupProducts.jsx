"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCards, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";

const products = [
  "hitku-food.webp",
  "scarlet-blinks.webp",
  "paibytwo.webp",
  "spolyn.webp",
  "superceuticals.webp",
  "exobot.webp",
  "orishj.webp",
];

export default function StartupProducts() {
  return (
    <section className="testimonial p-t-80 p-b-80">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-xl-4 m-b-lg-60 m-b-md-60 m-b-xs-60">
            <div
              className="testimonial-content"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="1000"
            >
              <div className="common-title text-start">
                <h2>Startup Product Launched</h2>
              </div>
              <div className="text">
                <p>
                  Explore innovative products successfully developed and
                  launched by our incubated startups, transforming ideas into
                  impactful market-ready solutions.
                </p>
              </div>
              <a className="e-primary-btn has-icon" href="/portfolio">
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
          <div className="col-xl-8">
            <div
              className="product-showcase"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1000"
            >
              <Swiper
                modules={[EffectCards, Autoplay, Navigation]}
                effect="cards"
                grabCursor
                cardsEffect={{
                  perSlideOffset: 10,
                  perSlideRotate: 3,
                  slideShadows: false,
                }}
                autoplay={{ delay: 2200, disableOnInteraction: false }}
                rewind
                navigation={{
                  prevEl: ".product-showcase-prev",
                  nextEl: ".product-showcase-next",
                }}
                className="product-showcase-swiper"
              >
                {products.map((image) => (
                  <SwiperSlide key={image}>
                    <div className="product-showcase-card">
                      <img alt="startup product" src={`/assets/img/partner/${image}`} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="product-showcase-nav">
                <button className="product-showcase-prev" aria-label="Previous product">
                  <i className="fa-regular fa-arrow-left"></i>
                </button>
                <button className="product-showcase-next" aria-label="Next product">
                  <i className="fa-regular fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
