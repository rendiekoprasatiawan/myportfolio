import { education } from "../content";

const Education = () => (
  <section id="education" className="section wrap">
    <h2>Education</h2>
    <dl className="rows">
      {education.map(({ school, detail }) => (
        <div key={school}>
          <dt>{school}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Education;
