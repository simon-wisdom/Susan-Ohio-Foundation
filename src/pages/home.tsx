import { Link } from "react-router-dom";

const programs = [
  {
    slug: "health-care",
    title: "Health Care Programmes",
    img: "https://placehold.co/600x400/e0f2fe/0284c7?text=Healthcare+Graphic", // Light blue gradient vibe
    desc: "Comprehensive health care initiatives...",
  },
  {
    slug: "microcredit",
    title: "Microcredit Facility",
    img: "https://placehold.co/600x400/f0fdf4/16a34a?text=Microcredit+Graphic", // Light green gradient vibe
    desc: "Providing financial support...",
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    img: "https://placehold.co/600x400/fefce8/ca8a04?text=Agriculture+Graphic", // Light yellow gradient vibe
    desc: "Promoting sustainable farming...",
  },
];

const galleryImages = [
  "https://placehold.co/300x200?text=Program+1",
  "https://placehold.co/300x200?text=Program+2",
  "https://placehold.co/300x200?text=Program+3",
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <h1>Susan Ohio Foundation (SOF)</h1>
          <p>
            Empowering rural women and children through sustainable development.
          </p>
        </div>
      </header>

      <section className="about container">
        <h2>About Us</h2>
        <p>
          Susan Ohio Foundation (SOF) is a trust fund foundation founded in 1993
          to empower rural women through developmental projects. The
          organization focuses on health care, microcredit facilities, and
          sustainable farming initiatives.
        </p>
        <p>
          The organization started operation in 1994 and was founded by the
          children of Mrs Susan Alu Ogar with a goal to empower rural women
          through developmental projects in view of reducing poverty.
        </p>
      </section>

      <section className="gallery container">
        <h2>Our Work in Action</h2>
        <div className="carousel">
          {galleryImages.map((src, i) => (
            <img key={i} src={src} alt={`Program image ${i + 1}`} />
          ))}
        </div>
      </section>

      <section className="programs container">
        <h2>Our Programs</h2>
        <p>
          SOF implements a variety of donor-funded programs such as
          scholarships, infrastructure improvements, and community health
          initiatives.
        </p>
      </section>

      <div className="program-cards">
        {programs.map((p) => (
          <div className="card" key={p.slug}>
            <img src={p.img} alt={p.title} />
            <div className="card-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <Link to={`/programs/${p.slug}`} className="learn-more">
                Learn More
              </Link>
            </div>
          </div>
        ))}
      </div>

      <section className="contact container">
        <h2>Contact Us</h2>
        <p>
          Email: <a href="mailto:ogarhubert@yahoo.com">ogarhubert@yahoo.com</a>
        </p>
        <p>Operational Office: Plot 6 Atekong Close, Calabar</p>
      </section>
    </>
  );
}
