import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data";
import { goTo } from "../lib/actions";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="text-sm text-muted">
            © {YEAR} All rights reserved. Built with React, TypeScript and Tailwind CSS.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
            <FiGithub size={18} />
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
            <FiLinkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
            <FiMail size={18} />
          </a>
          <button onClick={() => goTo("hero")} className="icon-btn" aria-label="Back to top">
            <FiArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
