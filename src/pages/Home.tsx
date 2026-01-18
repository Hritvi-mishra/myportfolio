import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>Hi, It's Hritvi Mishra</h1>
        <p className="subtitle">A CS student who codes, breaks things, fixes them again, and pretends it was intentional</p>
        <div className="hero-cta">
          <Link className="btn primary" to="/experience">See my work</Link>
          <Link className="btn outline" to="/contact">Get in touch</Link>
        </div>
      </div>
    </section>
  );
}
