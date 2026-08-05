const events = [
  {
    title: "Pre-Incubation Program for Future Founders",
    date: "15 June 2026 – 15 September 2026",
    venue: "AIC IIT Delhi, IIT Delhi Technopark (I-Tec), Sonipat, Haryana",
    image: "assets/img/workshop-program.png",
    link: "#!",
  },
  {
    title: "Startup Scale-Up Masterclass Series",
    date: "22 May 2026",
    venue: "AIC IIT Delhi, IIT Delhi Technopark (I-Tec), Sonipat, Haryana",
    image: "assets/img/workshop-program.png",
    link: "#!",
  },
];

export default function WorkShop() {
  return (
    <section className="workshop-program p-t-60 p-b-60">
      <div className="container">
        <div className="row">
          {events.map((event, index) => (
            <div className="col-lg-6" key={index}>
              <div className="event-card">
                <h2 className="mb-4">{event.title}</h2>

                <div className="info">
                  <i className="fa-solid fa-calendar-days"></i>
                  <div>
                    <b>Date:</b>
                    <p>{event.date}</p>
                  </div>
                </div>

                <div className="info">
                  <i className="fa-solid fa-location-dot"></i>
                  <div>
                    <b>Venue:</b>
                    <p>{event.venue}</p>
                  </div>
                </div>

                <a className="e-primary-btn has-icon mt-4" href={event.link}>
                  Know More
                  <span className="icon-wrap">
                    <span className="icon">
                      <i className="fa-regular fa-arrow-right"></i>
                      <i className="fa-regular fa-arrow-right"></i>
                    </span>
                  </span>
                </a>

                <div className="event-img mt-4">
                  <img src={event.image} alt={event.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}