"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const items = [
  {
    image: "/assets/img/thumbs/incubation.jpg",
    title: "Incubation & Funding Opportunities Program",
    text: "Empowering startups with funding and incubation support.",
  },
  {
    image: "/assets/img/thumbs/government.png",
    title: "Government, Industry & Investor Connections",
    text: "Connecting startups with industry, investors, and government.",
  },
  
  {
    image: "/assets/img/thumbs/expert-advisory.png",
    title: "Expert Advisory, IP & Scale Strategy Support",
    text: "Expert mentoring, IP guidance, and growth strategies.",
  },
  {
    image: "/assets/img/thumbs/high-end.webp",
    title: "High-End Infrastructure & Technology Access",
    text: "Access world-class labs and advanced technology facilities.",
  },
  {
    image: "/assets/img/thumbs/market-integration.jpg",
    title: "Industry-Led Validation & Market Integration",
    text: "Validate innovations for successful market adoption.",
  },
];

export default function HowWeAddValue() {
  return (
    <section className="our-camping-section overflow-x-clip p-t-100 p-b-100 p-t-xs-80 p-b-xs-80">
      <div className="container">
        <div className="row m-b-50 m-b-xs-40">
          <div className="col-xl-12">
            <div className="text-center">
              <div
                className="common-title mb-0"
                data-aos="fade-up"
                data-aos-delay="400"
                data-aos-duration="1000"
              >
                <h2>How AIC IIT Delhi Adds Value</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-12">
            <div
              className="camping-slider-active"
              data-aos="fade-up"
              data-aos-delay="600"
              data-aos-duration="1000"
            >
              <Swiper
                modules={[Navigation, Pagination]}
                slidesPerView={4}
                spaceBetween={24}
                navigation={{
                  prevEl: ".camping-button-prev",
                  nextEl: ".camping-button-next",
                }}
                pagination={{ el: ".camping-pagination", clickable: true }}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  576: { slidesPerView: 2 },
                  992: { slidesPerView: 3 },
                  1200: { slidesPerView: 4 },
                }}
                className="swiper"
              >
                {items.map((item) => (
                  <SwiperSlide key={item.title}>
                    <div className="camping-card">
                      <div className="thumb">
                        <a href="#!">
                          <img alt="thumb" src={item.image} />
                        </a>
                      </div>
                      <div className="content">
                        <div className="content-top">
                          <div className="title">
                            <h3>
                              <a href="#!">{item.title}</a>
                            </h3>
                          </div>
                          <div className="text">
                            <p>{item.text}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="camping-pagination-wrap">
                <div className="camping-pagination"></div>
              </div>
              <div className="camping-button-prev">
                <i className="fa-regular fa-arrow-left"></i>
              </div>
              <div className="camping-button-next">
                <i className="fa-regular fa-arrow-right"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="shape-1">
        <img alt="shape" src="/assets/img/shapes/shape-26.webp" />
      </div>
    </section>
  );
}
