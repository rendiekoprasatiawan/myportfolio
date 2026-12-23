import React from "react";
import { greetings, profile } from "../content";
import { linkedin } from "./links";
import photo from "../images/rendi.jpg";

const Greeting = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % greetings.length),
      2400,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="greeting">
      <span key={index}>{greetings[index]}</span>
    </p>
  );
};

const Hero = () => (
  <section className="hero wrap">
    <div className="hero-text">
      <Greeting />
      <h1>I am {profile.name}.</h1>
      <p className="headline">{profile.headline}</p>
      <p className="links">
        <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
    </div>
    <img className="portrait" src={photo} alt={profile.name} />
  </section>
);

export default Hero;
