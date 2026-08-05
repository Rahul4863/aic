"use client";
const team = [
  {
    image: "/assets/img/thumbs/alok-pandey.webp",
    alt: "thumb-17",
    name: "Mr. Alok Pandey",
    designation: "Chief Executive Officer",
    linkedin: "#!",
  },
  {
    image: "/assets/img/thumbs/himanshu-agrawal.webp",
    alt: "thumb-18",
    name: "Dr. Himanshu Agrawal",
    designation: "Manager",
    linkedin: "#!",
  },
  {
    image: "/assets/img/thumbs/akshay-kumar.webp",
    alt: "thumb-19",
    name: "Mr. Akshay Kumar Singh",
    designation: "Lead – Tech Labs",
    linkedin: "#!",
  },
  {
    image: "/assets/img/thumbs/krushna-tekale.webp",
    alt: "thumb-20",
    name: "Mr. Krushna Tekale",
    designation: "Associate – Programs",
    linkedin: "#!",
  },
];

export default function Team() {
  return (
    <section className="volunteer-section p-t-80 p-b-80">
      <div className="container">
        <div
          className="row justify-content-center"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="600"
        >
          {team.map((member) => (
            <div className="col-xl-4 m-b-30" key={member.name}>
              <div className="volunteer-card">
                <div className="thumb">
                  <img src={member.image} alt={member.alt} />
                </div>
                <div className="author-info">
                  <h5>{member.name}</h5>
                  <p>{member.designation}</p>
                </div>
                <div className="socials">
                  <a href={member.linkedin} className="share-button">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}