import Link from "next/link";
import { profile } from "@/data/profile";
import ContactButton from "./ContactButton";

export default function Footer() {
  return (
    <footer className="portfolio-shell site-footer">
      <div><h2>{profile.name}</h2><p>{profile.location}</p></div>
      <div className="link-row">
        <ContactButton className="text-link">Contact</ContactButton>
        <Link className="text-link" href="/resume">Résumé</Link>
        <a className="text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
        <a className="text-link" href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
