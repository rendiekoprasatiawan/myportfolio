import { skills } from "../content";

const Skills = () => (
  <section id="skills" className="section wrap">
    <h2>Skills</h2>
    <dl className="rows">
      {skills.map(({ group, items }) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd>{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
