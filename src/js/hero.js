import React from "react";
import { greetings, profile } from "../content";
import Cartons from "./cartons";
import { linkedin } from "./links";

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

  return <p className="greeting">{greetings[index]}</p>;
};

const Hero = () => (
  <>
    <div className="hero wrap">
      <h1>
        <span className="sr-only">{profile.name}</span>
        <Cartons />
      </h1>
    </div>
    <div className="floor">
      <div className="wrap intro">
        <Greeting />
        <p className="headline">{profile.headline}</p>
        <p className="intro-links">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </div>
    </div>
  </>
);

export default Hero;
