import React from "react";

const sections = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

const Navbar = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="logo" href="#home" onClick={() => setOpen(false)}>
          RenkoPr<span aria-hidden="true">&lt;&gt;</span>
          <span className="sr-only">a</span>s
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav-links" className={open ? "is-open" : ""}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
