"use client";

import { useState } from "react";

const timeline = [
  {
    year: "2020",
    title: "Strengthening the Startup Ecosystem",
    text: "AIC IIT Delhi expanded its incubation programs to support technology-driven startups with expert mentorship, business guidance, and access to industry networks, empowering innovators to transform ideas into successful ventures.",
  },
  {
    year: "2021",
    title: "Driving Innovation Through Collaboration",
    text: "Strategic collaborations with industry leaders, investors, and academic institutions enabled startups to accelerate product development, secure funding opportunities, and achieve sustainable business growth.",
  },
  {
    year: "2022",
    title: "Supporting Deep-Tech Entrepreneurs",
    text: "Focused incubation initiatives encouraged startups working in AI, healthcare, sustainability, robotics, and advanced technologies, providing them with world-class infrastructure and technical expertise.",
  },
  {
    year: "2023",
    title: "Scaling Impact Across Industries",
    text: "Incubated startups achieved significant milestones through market expansion, investment readiness, and commercialization, contributing innovative solutions across multiple sectors in India and beyond.",
  },
  {
    year: "2024",
    title: "Building the Future of Entrepreneurship",
    text: "AIC IIT Delhi continues to nurture visionary entrepreneurs by fostering innovation, enabling research commercialization, and creating a vibrant ecosystem that transforms groundbreaking ideas into impactful businesses.",
  },
];

export default function OurHistory() {
  const [activeYear, setActiveYear] = useState(timeline[0].year);
  const activeItem = timeline.find((item) => item.year === activeYear);

  return (
    <section
      className="about-us-section-3"
      style={{
        backgroundImage:
          "url(/assets/img/bg/why-us-bg.webp), url(/assets/img/bg/about-us-bg.webp)",
      }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="col-xl-6 adjusted-margin">
            <div
              className="about-us-content adjusted-padding"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <div className="common-subtitle">
                <img src="/assets/img/icons/icon-2.svg" alt="icon-2" />
                <span>Our History</span>
              </div>
              <div className="common-title text-start">
                <h2>Journey Was Started</h2>
              </div>
              <div className="c-tabs-wrapper">
                <ul className="nav nav-tabs" role="tablist">
                  {timeline.map((item) => (
                    <li className="nav-item" role="presentation" key={item.year}>
                      <button
                        className={`nav-link ${item.year === activeYear ? "active" : ""}`}
                        type="button"
                        role="tab"
                        aria-selected={item.year === activeYear}
                        onClick={() => setActiveYear(item.year)}
                      >
                        {item.year}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="tab-content">
                  <div className="tab-pane fade active show" role="tabpanel">
                    <div className="tab-content">
                      <div className="year">
                        <h6>Year {activeItem.year}</h6>
                      </div>
                      <div className="reward">
                        <h5>{activeItem.title}</h5>
                      </div>
                      <div className="text">
                        <p>{activeItem.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
