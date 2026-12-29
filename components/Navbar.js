// Displays the sticky navbar and command palette shortcut.
"use client";

import { profile } from "@/data/profile";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  function openCommands() {
    if (pathname !== "/") router.push("/?command=1");
    else window.dispatchEvent(new Event("open-command-palette"));
  }
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand navbar-name" href={pathname === "/" ? "#top" : "/"} aria-label={`${profile.name} home`}>{profile.name}</a>
        <button className="nav-command" onClick={openCommands}><span>/</span> Command</button>
      </nav>
    </header>
  );
}
