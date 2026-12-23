import { skills } from "../content";

const Skills = () => (
  <section id="skills" className="skills">
    <div className="wrap">
      <h2>Skills</h2>
      <dl className="label">
        {skills.map(({ group, items }) => (
          <div key={group} className={items.length > 6 ? "two-up" : ""}>
            <dt>{group}</dt>
            {items.map((item) => (
              <dd key={item}>{item}</dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
