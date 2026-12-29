// Opens portfolio sections through slash commands.
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { navigateToSection } from "@/lib/stageNavigation";

const commands = [
  { command: "/about", label: "About me", detail: "Learn more about me", section: "about" },
  { command: "/experience", label: "Experience", detail: "Explore professional experience", section: "experience" },
  { command: "/skills", label: "Skills & tools", detail: "Explore my toolkit", section: "skills" },
  { command: "/projects", label: "Projects", detail: "Browse selected work", section: "projects" },
  { command: "/contact", label: "Contact", detail: "Get in touch", section: "contact" },
  { command: "/agent", label: "Open portfolio chat", detail: "Ask about skills, work, or contact", action: "agent" },
];
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const filtered = useMemo(() => commands.filter((item) => `${item.command} ${item.label}`.toLowerCase().includes(query.toLowerCase())), [query]);
  useEffect(() => {
    const show = () => { setOpen(true); setQuery(""); setActive(0); };
    if (new URLSearchParams(window.location.search).get("command") === "1") {
      show();
      window.history.replaceState(window.history.state, "", "/");
    }
    const keys = (event) => {
      if ((event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName) && !document.activeElement?.isContentEditable) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) { event.preventDefault(); show(); }
    };
    window.addEventListener("keydown", keys); window.addEventListener("open-command-palette", show);
    return () => { window.removeEventListener("keydown", keys); window.removeEventListener("open-command-palette", show); };
  }, []);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  function close() { setOpen(false); setQuery(""); }
  function run(item) {
    close();
    if (item.section) {
      navigateToSection(item.section);
    }
    if (item.action === "agent") window.dispatchEvent(new Event("open-agent-chat"));
  }
  function onKeyDown(event) {
    if (event.key === "Escape") { close(); return; }
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((value) => (value + 1) % Math.max(filtered.length, 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActive((value) => (value - 1 + filtered.length) % Math.max(filtered.length, 1)); }
    if (event.key === "Enter" && filtered[active]) run(filtered[active]);
  }
  if (!open) return null;
  return <div className="palette-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><div className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette"><div className="palette-search"><span>⌕</span><input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={onKeyDown} placeholder="Type a command or search..." aria-label="Search commands" /><kbd>ESC</kbd></div><div className="palette-label">QUICK COMMANDS</div><div className="palette-results">{filtered.length ? filtered.map((item, index) => <button className={`palette-option ${active === index ? "active" : ""}`} key={item.command} onMouseEnter={() => setActive(index)} onClick={() => run(item)}><span className="command-name">{item.command}</span><span className="command-detail">{item.detail}</span><span className="command-enter">↵</span></button>) : <p className="palette-empty">No matching commands.</p>}</div><div className="palette-hints"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> select</span><span><kbd>esc</kbd> close</span></div></div></div>;
}
