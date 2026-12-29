// Ye file poster-style intro, command hint aur moving skills strip dikhati hai.
"use client";

import { profile } from "@/data/profile";

export default function Hero() {
  const [firstName, ...lastName] = profile.name.split(" ");
  const marqueeItems = [profile.role, ...profile.skills.frontend.slice(0, 2), profile.skills.languages[0], profile.projects[1]?.tech?.[0] || profile.skills.backend[0]];
  function openPalette() {
    window.dispatchEvent(new Event("open-command-palette"));
  }

  return (
    <>
      <section id="top" className="hero section-shell poster-hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {profile.role}</p>
          <h1 className="poster-name"><span>{firstName.toUpperCase()}</span><span className="poster-outline">{lastName.join(" ").toUpperCase()}</span></h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">View Projects <span>↗</span></a><a className="button button-quiet" href="#contact">Contact Me</a></div>
          <button className="terminal-hint" onClick={openPalette}><span>&gt; type / to explore</span><i aria-hidden="true">_</i></button>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-monogram">{firstName.slice(0, 1)}{lastName[0]?.slice(0, 1)}<span>_</span></div><div className="hero-chip chip-one">{profile.skills.frontend[1]}</div><div className="hero-chip chip-two">{profile.skills.fundamentals[5]}</div><div className="hero-chip chip-three">{profile.location}</div></div>
        <a className="scroll-cue" href="#about">Scroll to explore <span>↓</span></a>
      </section>
      <div className="marquee" aria-label={`Skills: ${marqueeItems.join(", ")}`}><div className="marquee-track" aria-hidden="true">{[0, 1].map((copy) => <div className="marquee-group" key={copy}>{marqueeItems.map((item, index) => <span key={`${copy}-${index}`}>{item.toUpperCase()} <i>•</i></span>)}</div>)}</div></div>
    </>
  );
}
