// Ye file sticky navbar aur command palette ka shortcut dikhati hai.
"use client";

import { profile } from "@/data/profile";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand navbar-name" href="#top" aria-label={`${profile.name} home`}>{profile.name}</a>
        <button className="nav-command" onClick={() => window.dispatchEvent(new Event("open-command-palette"))}><span>/</span> Command</button>
      </nav>
    </header>
  );
}
