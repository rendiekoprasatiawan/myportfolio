import { skills } from "../content";

const Skills = () => (
  <section id="skills" className="section">
    <div className="wrap split">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
