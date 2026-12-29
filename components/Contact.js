// Ye file English contact heading aur secure local API form dikhati hai.
"use client";

import { useEffect, useState } from "react";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [tokensRemaining, setTokensRemaining] = useState(3);
  const [waitSeconds, setWaitSeconds] = useState(0);
  const emailInvalid = emailTouched && Boolean(email.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  useEffect(() => {
    if (waitSeconds <= 0) return undefined;
    const timer = window.setInterval(() => {
      setWaitSeconds((remaining) => {
        if (remaining <= 1) {
          setTokensRemaining((tokens) => Math.min(3, tokens + 1));
          return 0;
        }
        return remaining - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [waitSeconds > 0]);

  function formatWait(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainder = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainder}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const formData = new FormData(event.currentTarget);
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = await response.json();
      if (response.status === 429) {
        const retrySeconds = Number(result.retryAfterSeconds || response.headers.get("Retry-After") || 1);
        setTokensRemaining(0);
        setWaitSeconds(retrySeconds);
        throw new Error("Please wait before sending another message.");
      }
      if (!response.ok || !result.success) throw new Error(result.error || "Message could not be sent. Please try again.");
      setTokensRemaining(Number(result.tokensRemaining ?? Math.max(0, tokensRemaining - 1)));
      setWaitSeconds(Number(result.retryAfterSeconds || 0));
      setSent(true);
    } catch (submitError) {
      if (submitError.message === "Enter a valid email address.") setEmailTouched(true);
      setError(submitError.message || "Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section-shell content-section stage-content contact-stage">
      <div className="contact-stage-inner">
        <div className="contact-copy">
          <h2>Let&apos;s <span>Connect</span></h2>
          <p>Have a role, a project, or just an idea? Drop a message. I usually reply within 24 hours.</p>
        </div>

        {sent ? (
          <p className="contact-success" role="status">Message sent. I will get back to you soon.</p>
        ) : (
          <form className="contact-form contact-message-form" onSubmit={handleSubmit} noValidate>
            <label className={`contact-field${name ? " is-filled" : ""}`}>
              <span>Name</span>
              <input name="name" type="text" autoComplete="name" aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label className={`contact-field${email ? " is-filled" : ""}${emailInvalid ? " is-invalid" : ""}`}>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" aria-label="Email" aria-invalid={Boolean(emailInvalid)} value={email} onChange={(event) => setEmail(event.target.value)} onBlur={() => setEmailTouched(true)} />
              {emailInvalid && <small className="contact-inline-error" role="status">Enter a valid email address.</small>}
            </label>
            <label className={`contact-field contact-message-field${message ? " is-filled" : ""}`}>
              <span>Message</span>
              <textarea name="message" rows="3" aria-label="Message" value={message} onChange={(event) => setMessage(event.target.value)} />
            </label>
            <label className="contact-honeypot" aria-hidden="true" tabIndex="-1">
              <span>Do not fill this field</span>
              <input name="botcheck" type="text" tabIndex="-1" autoComplete="off" />
            </label>
            {error && <p className="contact-form-error" role="alert">{error}</p>}
            <button className="contact-submit" type="submit" disabled={sending || tokensRemaining === 0}>
              {sending ? "Sending..." : tokensRemaining === 0 ? `Please wait ${formatWait(waitSeconds)} to send again` : "Send Message"}
            </button>
            <div className="contact-token-status" role="status" aria-label={`${tokensRemaining} of 3 message tokens remaining`}>
              {[0, 1, 2].map((token) => <span className={token < tokensRemaining ? "is-available" : ""} key={token} />)}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
