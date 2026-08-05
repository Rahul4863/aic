import Counter from "@/components/ui/Counter";

const stats = [
  { icon: "fa-light fa-lightbulb-exclamation-on", end: 50, suffix: "+", label: "Startup Incubated" },
  { icon: "fa-light fa-handshake-simple", end: 100, suffix: "+", label: "Mentor Onboarded" },
  { icon: "fa-light fa-calendar-check", end: 50, suffix: "+", label: "Event Conducted" },
  { icon: "fa-light fa-lightbulb-exclamation-on", end: 200, suffix: "+", label: "Job Created" },
  { icon: "fa-light fa-people-dress", end: 12, suffix: "+", label: "Women-led Startups" },
  { icon: "fa-light fa-award", end: 20, suffix: "+", label: "Patent by Startups" },
  { icon: "fa-regular fa-hands-holding-dollar", end: 6, suffix: "Cr+", label: "Funding Raised by Startups" },
  { icon: "fa-regular fa-handshake-simple", end: 25, suffix: "+", label: "Industry Partners" },
];

export default function Achievements() {
  return (
    <div
      className="company-achievements p-t-80"
      data-aos="fade-up"
      data-aos-delay="200"
      data-aos-duration="1000"
    >
      <div className="container">
        <div className="row m-b-40">
          <div className="col-xl-12">
            <div className="text-center">
              <div
                className="common-title mb-0"
                data-aos="fade-up"
                data-aos-delay="400"
                data-aos-duration="1000"
              >
                <h2>AIC at a Glance</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="row row-gap-5 row-cols-1 row-cols-sm-1 row-cols-md-2 row-cols-lg-4">
          {stats.map((stat, index) => (
            <div className="col" key={index}>
              <div className="achievement">
                <i className={stat.icon}></i>
                <h2>
                  <Counter end={stat.end} />
                  {stat.suffix}
                </h2>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
