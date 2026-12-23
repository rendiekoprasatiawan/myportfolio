const sections = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

const Navbar = () => (
  <header className="nav wrap">
    <a className="logo" href="#home" aria-label="RenkoPras">
      RenkoPr&lt;&gt;s
    </a>
    <nav aria-label="Sections">
      {sections.map(([id, label]) => (
        <a key={id} href={`#${id}`}>
          {label}
        </a>
      ))}
    </nav>
  </header>
);

export default Navbar;
