import React from "react";
import { experience, greetings, profile } from "../content";
import { linkedin } from "./links";

const Greeting = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % greetings.length),
      2400
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="greeting">
      <span key={index}>{greetings[index]}</span>
    </p>
  );
};

const Hero = () => {
  const path = [...experience].reverse();

  return (
    <section className="hero">
      <div className="wrap">
        <Greeting />
        <h1>I am {profile.name}.</h1>
        <p className="headline">{profile.headline}</p>
        <div className="actions">
          <a className="button" href="#contact">
            Contact me
          </a>
          <a
            className="button button-quiet"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            View LinkedIn
          </a>
        </div>
        <ol className="path" aria-label="Career path">
          {path.map((job) => (
            <li key={job.id}>
              <a href={`#${job.id}`}>
                <span className="path-year">{job.start}</span>
                <span className="path-name">{job.summary}</span>
                <span className="path-company">{job.company}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Hero;
