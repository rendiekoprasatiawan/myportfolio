import { experience } from "../content";

const VISIBLE = 2;

const Points = ({ items }) => (
  <ul>
    {items.map((text) => (
      <li key={text}>{text}</li>
    ))}
  </ul>
);

const Experience = () => (
  <section id="experience" className="section wrap">
    <h2>Experience</h2>
    <div>
      {experience.map((job) => (
        <article key={job.id} className="job">
          <h3>{job.role}</h3>
          <p className="quiet">{job.company}</p>
          <p className="quiet">
            {job.period}. {job.type}.
          </p>
          <Points items={job.points.slice(0, VISIBLE)} />
          <details>
            <summary aria-label={`Read more about ${job.role}`}>
              Read more
            </summary>
            <Points items={job.points.slice(VISIBLE)} />
          </details>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
