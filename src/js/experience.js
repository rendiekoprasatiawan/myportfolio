import { experience } from "../content";

const VISIBLE = 4;

const Points = ({ items }) => (
  <ul>
    {items.map((text) => (
      <li key={text}>{text}</li>
    ))}
  </ul>
);

const Experience = () => (
  <section id="experience" className="section">
    <div className="wrap">
      <h2>Experience</h2>
      {experience.map((job) => (
        <article key={job.id} id={job.id} className="split job">
          <div className="job-meta">
            <p className="job-period">{job.period}</p>
            <p>{job.company}</p>
            <p>{job.type}</p>
          </div>
          <div className="job-body">
            <h3>{job.role}</h3>
            <Points items={job.points.slice(0, VISIBLE)} />
            {job.points.length > VISIBLE && (
              <details>
                <summary>{job.points.length - VISIBLE} more points</summary>
                <Points items={job.points.slice(VISIBLE)} />
              </details>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
