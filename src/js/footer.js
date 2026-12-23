import { profile } from "../content";
import { socials } from "./links";

const Footer = () => (
  <footer id="contact" className="contact">
    <div className="wrap">
      <h2>Contact</h2>
      <p className="contact-main">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
          Message on WhatsApp
        </a>
      </p>
      <div className="contact-end">
        <ul>
          {socials.map(({ name, url }) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {name}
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
