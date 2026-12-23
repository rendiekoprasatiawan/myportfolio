import { profile } from "../content";
import { profiles, socials } from "./links";

const LinkList = ({ title, items }) => (
  <div>
    <h3>{title}</h3>
    <ul>
      {items.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => (
  <footer id="contact" className="bottom">
    <div className="wrap">
      <div className="bottom-main">
        <div>
          <h2>Get in touch</h2>
          <p className="bottom-note">
            Questions about my projects or experience are welcome.
          </p>
          <p className="bottom-mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message me on WhatsApp
            </a>
          </p>
        </div>
        <LinkList title="Profiles" items={profiles} />
        <LinkList title="Social" items={socials} />
      </div>
      <div className="bottom-end">
        <p>
          &copy; {new Date().getFullYear()} REP, {profile.name}
        </p>
        <a href="#home">Back to top</a>
      </div>
    </div>
  </footer>
);

export default Footer;
