const cards = [
  {
    number: "01",
    image: "/assets/img/thumbs/ab1.jpg",
    title: "About AIC-IIT Delhi",
    paragraphs: [
      "AIC-IIT Delhi Incubation Centre is the trademark and brand name of the Atal Incubation Centre established at IIT Delhi Technopark, Sonipat. It is one among the several Atal Incubation Centres that is being established in the country and funded by Atal Innovation Mission set up by NITI Aayog. AIC- IIT Delhi Incubation Centre is registered as a not-for-profit Section 8 Company (erstwhile Section 25 Company under the Companies Act, 1956) and will be guided by well-qualified and competent Board of Directors.",
      "AIC-IIT Delhi is located at the Sonipat campus of state-of-the-art IIT Delhi and will have access to Institutes' Wi-Fi-enabled infrastructure like classrooms with LCD projectors, technical labs, seminar halls, conference rooms, board rooms, computer labs, cafeteria, vehicle parking and other facilities.",
    ],
  },
  {
    number: "02",
    image: "/assets/img/thumbs/ab2.png",
    title: "About IIT Delhi",
    paragraphs: [
      "Indian Institute of Technology Delhi is one of the 23 IITs created to be Centres of Excellence for training, research and development in science, engineering, and technology in India.",
      "Established as College of Engineering in 1961, the Institute was later declared as an Institution of National Importance under the \u201cInstitutes of Technology (Amendment) Act, 1963\u201d and was renamed as \u201cIndian Institute of Technology Delhi\u201d. It was then accorded the status of a Deemed University with powers to decide its own academic policy, to conduct its own examinations, and to award its own degrees.",
      "Since its inception, over 48000 have graduated from IIT Delhi in various disciplines including Engineering, Physical Sciences, Management and Humanities & Social Sciences. Of these, nearly 5070 received Ph.D. degrees. The number of students who graduated with B.Tech. degree is over 15738. The rest obtained Master's Degree in Engineering, Sciences and Business Administration. These alumni today work as scientists, technologists, business managers and entrepreneurs. There are several alumni who have moved away from their original disciplines and have taken to administrative services, active politics or are with NGOs. In doing so, they have contributed significantly to building of this nation, and to industrialization around the world.",
    ],
  },
  {
    number: "03",
    image: "/assets/img/thumbs/ab3.png",
    title: "About FITT",
    paragraphs: [
      "Foundation for Innovation and Technology Transfer (FITT) at IIT Delhi has been the vanguard of knowledge transfer activities from academia since its inception in 1992. This techno-commercial organization from academia is counted amongst the successful such organizations. FITT provides superior program management services and is steadily increasing its operational landscape. The varied roles of FITT can be seen in enabling innovations and technopreneurship, business partnerships, technology development, consultancy, collaborative R&D, technology commercialization, development programs, corporate memberships etc. These roles are necessitated by the key agenda of the Foundation to showcase the Institute's \u201cintellectual ware\u201d to industry, and thereby unlock it's knowledgebase and inculcate industrial relevance in teaching and research at IIT Delhi.",
      "DSIR has recognized FITT as a Scientific and Industrial Research Organization (SIRO). As a SIRO, FITT is eligible for full custom duty exemption for import of capital goods, raw materials and technology know-how that are required for execution of R&D programmes sponsored by the industry",
    ],
  },
];

export default function AboutIntro() {
  return (
    <section className="our-events-section-2 p-t-80 p-b-80 p-t-md-60 p-b-md-60 p-t-xs-40 p-b-xs-40">
      <div className="container">
        {cards.map((card, index) => (
          <div
            className="row event-card-3 sticky-card"
            key={card.title}
            style={{
              position: "sticky",
              top: `${80 + index * 20}px`, // har card thoda niche se stick hoga, taaki stack effect dikhe
              zIndex: index + 1,
              backgroundColor: "#fff", // zaroori hai warna neeche wala card transparent se dikhta rahega
              marginBottom: index !== cards.length - 1 ? 30 : 0,
              boxShadow: "0 -4px 20px rgba(0,0,0,0.08)", // optional, depth ke liye
            }}
            data-aos="fade-up"
            data-aos-delay={index === 0 ? 600 : 400}
            data-aos-duration="1000"
          >
            <div className="col-lg-4 adjusted-col-gap">
              <div className="event-thumb">
                <img alt="thumb" src={card.image} />
              </div>
            </div>
            <div className="col-lg-8 adjusted-col-gap">
              <div className="card-content">
                <div className="event-card-title">
                  <h2>{card.title}</h2>
                </div>
                <div className="event-card-text">
                  {card.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
            <div className="card-number-3">
              <h1>{card.number}</h1>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
