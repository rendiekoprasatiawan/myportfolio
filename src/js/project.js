import kpu from "../images/projects/kpu.png";
import siberkad from "../images/projects/siberkad.png";
import portfolio from "../images/projects/portfolio v2.png";

const projects = [
  {
    image: siberkad,
    title: "Lecture Filing",
    text:
      "A teaching handout module for a web-based lecture filing system. Lecturers create and manage handouts in one place, and students, faculty, and administrators can access and print them more easily.",
    tech: "Laravel, PHP, JavaScript, Bootstrap",
  },
  {
    image: kpu,
    title: "Mail Management",
    text:
      "An information system for incoming and outgoing mail at the Lampung Provincial Election Commission, built to improve administrative efficiency and data traceability.",
    tech: "Laravel, PHP, jQuery, Bootstrap",
  },
  {
    image: portfolio,
    title: "Portfolio",
    text:
      "My own website, rebuilt several times: first with HTML, CSS, JavaScript, and Bootstrap, then with React.",
    tech: "React, JavaScript, CSS",
  },
];

const Projects = () => (
  <section id="projects" className="section section-tint">
    <div className="wrap">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.title}>
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
            />
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            <p className="tech">{project.tech}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
