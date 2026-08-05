const posts = [
  {
    image: "/assets/img/thumbs/blog1.png",
    tag: "Incubation",
    date: "26/07/2026",
    title: "Innovation Begins Here: Inside AIC IIT Delhi",
  },
  {
    image: "/assets/img/thumbs/blog2.png",
    tag: "Sustainability",
    date: "24/07/2026",
    title: "Nurturing Ideas, Growing Sustainable Impact",
  },
  {
    image: "/assets/img/thumbs/blog3.png",
    tag: "Startup Ecosystem",
    date: "24/07/2026",
    title: "Empowering Green Innovation for Tomorrow",
  },
];

export default function LatestBlog() {
  return (
    <section className="latest-blog-section-2 p-t-100 p-b-100 p-b-md-80 p-t-xs-80 p-b-xs-60">
      <div className="container">
        <div className="text-center m-b-50 m-b-xs-40">
          <div
            className="common-subtitle"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            <img alt="icon-2" src="/assets/img/icons/icon-2.svg" />{" "}
            <span>News &amp; Blog</span>
          </div>
          <div
            className="common-title"
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="1000"
          >
            <h2>Check Latest Blog Post</h2>
          </div>
        </div>
        <div
          className="row row-gap-4 text-start"
          data-aos="fade-up"
          data-aos-delay="600"
          data-aos-duration="1000"
        >
          {posts.map((post) => (
            <div className="col-xl-4 col-md-6 col-sm-12" key={post.title}>
              <div className="blog-card-2">
                <div className="thumb">
                  <a href="#!">
                    <img alt={post.title} src={post.image} />
                  </a>
                  <div className="event-date">
                    <h2>{post.tag}</h2>
                  </div>
                </div>
                <div className="content">
                  <div className="content-top p-0 m-b-20">
                    <div className="author">
                      <div className="admin">
                        <i className="fa-regular fa-calendar-days fw-light"></i>{" "}
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="title">
                      <h3>
                        <a href="#!">{post.title}</a>
                      </h3>
                    </div>
                  </div>
                  <div className="content-bottom">
                    <a className="e-primary-btn has-icon" href="#!">
                      Read More
                      <span className="icon-wrap">
                        <span className="icon">
                          <i className="fa-regular fa-arrow-right"></i>
                          <i className="fa-regular fa-arrow-right"></i>
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
