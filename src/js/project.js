import siberkad from "../images/projects/siberkad.png";
import portfolio from "../images/projects/portfolio v2.png";

const Projects = () => (
  <section id="projects" className="projects wrap">
    <h2>Projects</h2>
    <article className="project-main">
      <img
        src={siberkad}
        width="2732"
        height="1536"
        alt="Teaching materials page of the lecture filing system"
      />
      <div>
        <h3>Lecture Filing</h3>
        <p>
          A teaching handout module for a web-based lecture filing system.
          Lecturers create and manage handouts in one place, and students,
          faculty, and administrators can access and print them more easily.
        </p>
        <p className="tech">Laravel, PHP, JavaScript, Bootstrap</p>
      </div>
    </article>
    <article className="project-second">
      <div>
        <h3>Portfolio</h3>
        <p>
          My own website, rebuilt several times: first with HTML, CSS,
          JavaScript, and Bootstrap, then with React. This is version two.
        </p>
        <p className="tech">HTML, CSS, JavaScript, Bootstrap, React</p>
      </div>
      <img
        src={portfolio}
        width="1920"
        height="1064"
        alt="Home page of the second version of this portfolio"
      />
    </article>
  </section>
);

export default Projects;
