const steps = [
  { arrow: "chart-arrow-3.png", icon: "fa-light fa-lightbulb-exclamation-on", title: "Idea", count: "01", highlight: false },
  { arrow: "chart-arrow-01.png", icon: "fa-light fa-filter", title: "Refine", count: "02", highlight: true },
  { arrow: "chart-arrow-3.png", icon: "fa-light fa-bullseye-arrow", title: "Define", count: "03", highlight: false },
  { arrow: "chart-arrow-01.png", icon: "fa-light fa-clipboard-list", title: "Test", count: "04", highlight: false },
  { arrow: "chart-arrow-3.png", icon: "fa-light fa-shield-check", title: "Validate", count: "05", highlight: false },
  { arrow: "chart-arrow-02.png", icon: "fa-light fa-store", title: "Commercialise", count: "06", highlight: true },
];

export default function StartupJourney() {
  return (
    <div className="how-it-work-fourteen p-t-80 p-b-80 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-12 col-lg-12">
            <div className="text-center m-b-60">
              <div
                className="common-title"
                data-aos="fade-up"
                data-aos-delay="400"
                data-aos-duration="1000"
              >
                <h2>Know your Startup Journey</h2>
              </div>
            </div>
          </div>
          <div className="col-xl-12 col-lg-12">
            <ul className="work-flow-chart">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  data-aos="fade-up"
                  data-aos-delay={500 + index * 100}
                >
                  <img src={`/assets/img/${step.arrow}`} alt="Img" />
                  <div className={`flow-chart-list ${step.highlight ? "bg-yelllow" : ""}`}>
                    <span className="chart-icon">
                      <i className={step.icon}></i>
                    </span>
                    <h6>{step.title}</h6>
                    <span className="chart-count">{step.count}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
