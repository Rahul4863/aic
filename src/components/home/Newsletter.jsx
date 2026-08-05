"use client";

import { useState } from "react";

export default function Newsletter() {
  const [form, setForm] = useState({
    fname: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire this up to your form submission endpoint (API route, email service, CRM, etc.)
    console.log("Newsletter form submitted:", form);
    setStatus("Thanks! We'll get back to you soon.");
    setForm({ fname: "", email: "", mobile: "", message: "" });
  };

  return (
    <section
      className="news-letter"
      style={{ backgroundImage: "url(/assets/img/bg/newsletter-bg.webp)" }}
    >
      <div className="news-letter-content">
        <div className="container">
          <div className="section-top-12">
            <div
              className="common-subtitle"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="1000"
            >
              <img alt="icon" src="/assets/img/icons/icon-2.svg" />{" "}
              <span>Fill the form</span>
            </div>
            <div
              className="common-title"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1000"
            >
              <h2>
                Ready to Build Your Startup?{" "}
                <span>
                  <img alt="icon" src="/assets/img/icons/icon-13.svg" />
                </span>
              </h2>
            </div>
          </div>
          <form className="form-2 w-75 mx-auto" onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-lg-4">
                <input
                  className="form-control"
                  id="fname"
                  placeholder="Full Name*"
                  type="text"
                  value={form.fname}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-lg-4">
                <input
                  className="form-control"
                  id="email"
                  placeholder="Email Id*"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-lg-4">
                <input
                  className="form-control"
                  id="mobile"
                  placeholder="Mobile Number*"
                  type="text"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-lg-12">
                <textarea
                  className="form-control"
                  id="message"
                  placeholder="Say Something..."
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>
            <button
              className="e-primary-btn has-icon m-t-30"
              data-aos="fade-up"
              data-aos-delay="600"
              data-aos-duration="1000"
              type="submit"
            >
              Subscribe Now{" "}
              <span className="icon-wrap">
                <span className="icon">
                  <i className="fa-regular fa-arrow-right"></i>
                  <i className="fa-regular fa-arrow-right"></i>
                </span>
              </span>
            </button>
            {status && <p className="mt-3 text-white">{status}</p>}
          </form>
        </div>
        <div className="shape">
          <img
            alt="shape"
            data-aos="fade-up"
            data-aos-delay="600"
            data-aos-duration="1000"
            src="/assets/img/shapes/shape-36.webp"
          />
        </div>
      </div>
    </section>
  );
}
