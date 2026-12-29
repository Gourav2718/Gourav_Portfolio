// Ye file profile data par local chat replies aur section navigation deti hai.
"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

const destinations = [
  { words: ["project", "projects", "work", "build"], section: "projects", reply: `Here are ${profile.name}'s projects. You can browse the cards or add a project link there.` },
  { words: ["skill", "skills", "tech", "technology"], section: "skills", reply: `The current toolkit includes ${profile.skills.languages.join(", ")}, ${profile.skills.frontend.join(", ")}, and more.` },
  { words: ["contact", "email", "reach"], section: "contact", reply: `Use the contact form to reach ${profile.name}. I’ll take you to the contact section.` },
  { words: ["about", "who", "location"], section: "about", reply: `${profile.name} is an ${profile.role} based in ${profile.location}.` },
];
export default function AgentChat({ showLauncher = true }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: "agent", text: `Hi! I’m a local guide to ${profile.name}'s portfolio. Ask about projects, skills, contact, or about.` }]);
  const [draft, setDraft] = useState("");
  const inputRef = useRef(null);
  const endRef = useRef(null);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-agent-chat", show);
    return () => window.removeEventListener("open-agent-chat", show);
  }, []);
  useEffect(() => { if (open) { inputRef.current?.focus(); endRef.current?.scrollIntoView({ behavior: "smooth" }); } }, [open, messages]);
  function send(event) {
    event.preventDefault();
    const text = draft.trim(); if (!text) return;
    const match = destinations.find((item) => item.words.some((word) => text.toLowerCase().includes(word)));
    setMessages((current) => [...current, { from: "user", text }, { from: "agent", text: match?.reply || `I can help you explore ${profile.name}'s projects, skills, about section, or contact details. Try asking “show projects”.` }]);
    setDraft("");
    if (match) document.getElementById(match.section)?.scrollIntoView({ behavior: "smooth" });
  }
  if (!open && !showLauncher) return null;
  return <div className={`agent-widget ${showLauncher ? "" : "agent-command-widget"}`}>{showLauncher && <button className={`agent-launcher ${open ? "is-open" : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}>{open ? "×" : <><span className="agent-spark">✳</span><span>Ask agent</span></>}</button>}{open && <section className="chat-panel" aria-label="Portfolio assistant"><header className="chat-header"><div className="chat-avatar">✳</div><div><strong>Portfolio guide</strong><span><i /> Local assistant</span></div><button onClick={() => setOpen(false)} aria-label="Close chat">×</button></header><div className="chat-messages">{messages.map((message, index) => <p className={`chat-message ${message.from}`} key={index}>{message.text}</p>)}<div ref={endRef} /></div><form className="chat-form" onSubmit={send}><input ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about this portfolio..." aria-label="Message the portfolio guide" /><button type="submit" aria-label="Send message">↗</button></form><p className="chat-footnote">Local demo · No message is sent to a server</p></section>}</div>;
}
