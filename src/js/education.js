import { education } from "../content";

const Education = () => (
  <section id="education" className="section section-last">
    <div className="wrap split">
      <h2>Education</h2>
      <ul className="schools">
        {education.map(({ school, detail }) => (
          <li key={school}>
            <h3>{school}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Education;
