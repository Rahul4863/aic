export default function Breadcrumb({ title }) {
  return (
    <section className="breadcrumb-section">
      <div
        className="breadcrumb-content"
        style={{ backgroundImage: "url(/assets/img/bg/breadcrumb-bg.webp)" }}
      >
        <div
          className="breadcrumb-title"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="400"
        >
          <h2>{title}</h2>
          <div className="title-divider">
            <span></span>
            <i className="fa-solid fa-diamond"></i>
            <span></span>
          </div>
        </div>
        <div className="shape-1">
          <img src="/assets/img/shapes/shape-1.webp" alt="shape" />
        </div>
      </div>
    </section>
  );
}
