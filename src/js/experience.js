import { experience } from "../content";
import kpu from "../images/projects/kpu.png";

const Experience = () => (
  <section id="experience" className="experience wrap">
    <h2>Experience</h2>
    {experience.map((job) => (
      <article key={job.id} className="job">
        <header>
          <h3>{job.role}</h3>
          <p>{job.company}</p>
          <p>{job.type}</p>
          <p>{job.period}</p>
        </header>
        {job.figure ? (
          <p className="figure">
            <strong>{job.figure.value}</strong>
            <span>{job.figure.label}</span>
          </p>
        ) : (
          <figure>
            <img
              src={kpu}
              width="1920"
              height="1080"
              alt="Dashboard of the mail management system for KPU Provinsi Lampung"
            />
            <figcaption>
              Mail Management, built with Laravel, PHP, jQuery, and Bootstrap
            </figcaption>
          </figure>
        )}
        <ul className={job.points.length > 4 ? "points" : "points points-few"}>
          {job.points.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </article>
    ))}
  </section>
);

export default Experience;
