// Displays the portfolio name in the shared navbar.

import { profile } from "@/data/profile";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand navbar-name" href="/" aria-label={`${profile.name} home`}>{profile.name}</a>
      </nav>
    </header>
  );
}
