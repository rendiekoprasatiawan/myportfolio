import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { profile } from "../content";
import { socials } from "./links";

const Footer = () => (
  <footer id="contact" className="contact">
    <div className="wrap">
      <h2>Contact</h2>
      <a className="contact-mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="actions">
        <a
          className="button"
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message on WhatsApp
        </a>
      </div>
      <div className="contact-end">
        <ul className="socials">
          {socials.map(({ name, icon, url }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={icon} /> {name}
              </a>
            </li>
          ))}
        </ul>
        <p>RenkoPras &copy; All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
