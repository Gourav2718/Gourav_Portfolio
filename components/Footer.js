// Ye file profile naam aur social links ke saath footer dikhati hai.
import { profile } from "@/data/profile";

export default function Footer() {
  return <footer className="footer"><div className="footer-inner"><a className="brand" href="#top">{profile.name.split(" ")[0]}<span>.</span></a><p>Designed &amp; built by {profile.name} · {profile.location}</p><div className="footer-socials">{Object.entries(profile.socials).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}</div><span className="copyright">© {new Date().getFullYear()}</span></div></footer>;
}
