import { education } from "../content";

const Education = () => (
  <section id="education" className="education wrap">
    <h2>Education</h2>
    <ul>
      {education.map(({ school, detail }) => (
        <li key={school}>
          <h3>{school}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Education;
