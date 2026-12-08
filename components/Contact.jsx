import CopyEmail from "./CopyEmail";
import { profile, contact } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="frame">
        <h2 className="contact__title">{contact.title}</h2>
        <p className="contact__text">{contact.text}</p>
        <CopyEmail email={profile.email} />
        <p className="contact__links">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
