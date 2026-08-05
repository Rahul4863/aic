"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "animate.css";

const slides = [
  {
    image: "/assets/img/bg/banner1.webp",
    title: [
      "India's Launchpad for ",
      { highlight: "Innovation" },
      " & Entrepreneurship",
    ],
    cta: "Discover More",
  },
  {
    image: "/assets/img/bg/banner2.webp",
    title: [
      "Building Tomorrow's ",
      { highlight: "Innovators" },
      ", Today",
    ],
    cta: "Start the Journey",
  },
  {
    image: "/assets/img/bg/banner3.webp",
    title: [
      "Transforming Ideas into High-Impact ",
      { highlight: "Ventures" },
    ],
    cta: "Start the Journey",
  },
  {
    image: "/assets/img/bg/banner4.webp",
    title: [
      "Empowering Innovators. Building Tomorrow's ",
      { highlight: "Enterprises." },
    ],
    cta: "Start the Journey",
  },
  {
    image: "/assets/img/bg/banner5.webp",
    title: [
      "Transforming Ideas into ",
      { highlight: "High-Impact" },
      " Ventures",
    ],
    cta: "Discover More",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="hero-slider-active-2">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ el: ".hero-slider-pagination-2", clickable: true }}
        loop
        className="swiper"
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="hero-slide-2">
              <img src={slide.image} alt="banner" />
              <div className="container">
                <div className="hero-content-2">
                  <div
                    className="title animate__animated animate__fadeInUp"
                    data-animation="animate__fadeInUp"
                    data-delay="0.3s"
                    key={`title-${activeIndex}-${index}`}
                    style={{ animationDelay: "0.3s" }}
                  >
                    <h1>
                      {slide.title.map((part, i) =>
                        typeof part === "string" ? (
                          part
                        ) : (
                          <span key={i}>{part.highlight}</span>
                        )
                      )}
                    </h1>
                  </div>
                  <div
                    className="join-us animate__animated animate__fadeInUp"
                    data-animation="animate__fadeInUp"
                    data-delay="0.5s"
                    key={`join-${activeIndex}-${index}`}
                    style={{ animationDelay: "0.5s" }}
                  >
                    <a className="e-primary-btn has-icon" href="/about">
                      {slide.cta}{" "}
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
              <div className="blur-circle"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="hero-slider-pagination-2"></div>
    </section>
  );
}