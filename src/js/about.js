import { profile } from "../content";

const About = () => {
  const [lead, ...rest] = profile.about;

  return (
    <section id="about" className="about">
      <div className="wrap">
        <h2>About</h2>
        <p className="lead">{lead}</p>
        <div className="about-rest">
          {rest.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
