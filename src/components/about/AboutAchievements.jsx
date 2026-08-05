import Counter from "@/components/ui/Counter";

const stats = [
  { icon: "fa-light fa-lightbulb-exclamation-on", end: 50, label: "Startup Incubated" },
  { icon: "fa-light fa-handshake-simple", end: 100, label: "Mentor Onboarded" },
  { icon: "fa-light fa-calendar-check", end: 50, label: "Program/Event Conducted" },
];

export default function AboutAchievements() {
  return (
    <div
      className="company-achievements p-t-80 p-b-80"
      data-aos="fade-up"
      data-aos-delay="200"
      data-aos-duration="1000"
    >
      {stats.map((stat) => (
        <div className="achievement" key={stat.label}>
          <i className={stat.icon}></i>
          <h2>
            <Counter end={stat.end} />+
          </h2>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
