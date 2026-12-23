import { profile } from "../content";

const About = () => (
  <section id="about" className="section">
    <div className="wrap split">
      <h2>About</h2>
      <div className="prose">
        {profile.about.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
