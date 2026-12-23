import { profile } from "../content";
import { socials } from "./links";

const Footer = () => (
  <footer id="contact" className="bottom">
    <div className="section wrap">
      <h2>Contact</h2>
      <div>
        <p className="contact-mail">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p className="links">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          {socials.map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ))}
        </p>
        <p className="quiet copyright">
          REP, {profile.name} &copy; All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
