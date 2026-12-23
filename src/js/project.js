import kpu from "../images/projects/kpu.png";
import siberkad from "../images/projects/siberkad.png";
import portfolio from "../images/projects/portfolio v2.png";

const projects = [
  {
    image: siberkad,
    title: "Lecture Filing",
    text: "A teaching handout module that lets lecturers create, manage, and share handouts in one place.",
    tech: "Laravel, PHP, JavaScript, Bootstrap",
  },
  {
    image: kpu,
    title: "Mail Management",
    text: "Incoming and outgoing mail for the Lampung Provincial Election Commission.",
    tech: "Laravel, PHP, jQuery, Bootstrap",
  },
  {
    image: portfolio,
    title: "Portfolio",
    text: "Earlier versions of this website, rebuilt over the years.",
    tech: "HTML, CSS, JavaScript, Bootstrap, React",
  },
];

const Projects = () => (
  <section id="projects" className="section wrap">
    <h2>Projects</h2>
    <div className="projects">
      {projects.map(({ image, title, text, tech }) => (
        <article key={title}>
          <img src={image} alt={`Screenshot of ${title}`} />
          <h3>{title}</h3>
          <p>{text}</p>
          <p className="quiet">{tech}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
