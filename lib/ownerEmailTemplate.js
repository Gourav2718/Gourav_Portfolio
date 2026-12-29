// Ye file sirf portfolio contact message ka owner email banati hai.
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function emailFrame(content) {
  return `<!doctype html><html><body style="margin:0;padding:16px;background:#050505;color:#F2EDE4;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#0E0E0E;color:#F2EDE4;">
      <tr><td style="padding:32px 20px;">${content}</td></tr>
    </table>
  </body></html>`;
}

export function buildOwnerEmail({ name, email, message, sentAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br>");
  const safeTime = escapeHtml(sentAt);
  return {
    text: `Portfolio se naya message\n\nNaam: ${name}\nEmail: ${email}\nMessage:\n${message}\n\nTime: ${sentAt}`,
    html: emailFrame(`<h1 style="margin:0 0 24px;font-size:26px;line-height:1.2;color:#F2EDE4;">Portfolio se naya message</h1>
      <p style="margin:0 0 10px;color:#D6D9DE;"><strong style="color:#F2EDE4;">Naam:</strong> ${safeName}</p>
      <p style="margin:0 0 10px;color:#D6D9DE;"><strong style="color:#F2EDE4;">Email:</strong> <a href="mailto:${safeEmail}" style="color:#FF5C28;">${safeEmail}</a></p>
      <p style="margin:22px 0 8px;color:#F2EDE4;font-weight:bold;">Message</p>
      <p style="margin:0;color:#D6D9DE;line-height:1.7;overflow-wrap:anywhere;">${safeMessage}</p>
      <p style="margin:24px 0 0;color:#B8BCC4;font-size:12px;">Time: ${safeTime}</p>`),
  };
}
