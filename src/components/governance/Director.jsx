"use client";
const directors = [
  {
    image: "/assets/img/thumbs/rangan-banerjee.webp",
    alt: "thumb-17",
    name: "Prof. Rangan Banerjee",
    designation: "Director, IIT Delhi",
  },
  {
    image: "/assets/img/thumbs/jayant_jain.webp",
    alt: "thumb-18",
    name: "Prof. jayant jain",
    designation: "Dean Corporate Relations, IIT Delhi",
  },
  {
    image: "/assets/img/thumbs/pvm.webp",
    alt: "thumb-19",
    name: "Prof. PVM Rao",
    designation: "Head, Department of Design, IIT Delhi",
  },
  {
    image: "/assets/img/thumbs/nalin-kohli.webp",
    alt: "thumb-20",
    name: "Mr Nalin Kohli",
    designation: "Chairman, Araina Group",
  },
  {
    image: "/assets/img/thumbs/nikhil-agarwal.webp",
    alt: "thumb-78",
    name: "Dr. Nikhil Agarwal",
    designation: "MD FITT IIT Delhi",
  },
  {
    image: "/assets/img/thumbs/somnath.webp",
    alt: "thumb-79",
    name: "Prof. Somnath Baidya Roy",
    designation: "Head, Centre for Atmospheric Sciences",
  },
  {
    image: "/assets/img/thumbs/vinay_dhingra.webp",
    alt: "thumb-80",
    name: "Mr. Vinay Dhingra",
    designation: "Senior Director, Honda India Foundation",
  },
];
export default function Director() {
  return (
    <section className="volunteer-section p-t-80 p-b-80">
      <div className="container">
        <div
          className="row justify-content-center"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="600"
        >
          <div className="col-xl-12 col-lg-12">
            <div className="text-center m-b-30">
              <div
                className="common-title"
                data-aos="fade-up"
                data-aos-delay="400"
                data-aos-duration="1000"
              >
                <h2>Board Of Directors</h2>
              </div>
            </div>
          </div>
          {directors.map((director) => (
            <div className="col-xl-4 m-b-30" key={director.name}>
              <div className="volunteer-card">
                <div className="thumb">
                  <img src={director.image} alt={director.alt} />
                </div>
                <div className="author-info">
                  <h5>{director.name}</h5>
                  <p>{director.designation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}