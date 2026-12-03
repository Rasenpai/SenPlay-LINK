import { useState } from "react";
import "./styles/Link.css";
import logo from "./assets/logo.png";

const PORTAL = "https://v2.senplay.web.id";

const LINKS = [
  {
    title: "Website Utama SenPlay",
    note: "Pintu utama SenPlay",
    href: "https://senplay.web.id",
    icon: "home",
    featured: true,
  },
  {
    title: "Website Portal",
    note: "Semua layanan dalam satu portal",
    href: PORTAL,
    icon: "grid",
  },
  {
    title: "SenPlay Anime",
    note: "Nonton anime sub Indo",
    href: `${PORTAL}/anime`,
    icon: "play",
  },
  {
    title: "SenPlay Movie",
    note: "Nonton film",
    href: `${PORTAL}/movie`,
    icon: "film",
  },
  {
    title: "SenPlay Donghua",
    note: "Nonton animasi Tiongkok",
    href: `${PORTAL}/donghua`,
    icon: "star",
  },
  {
    title: "SenPlay Komik",
    note: "Baca komik",
    href: `${PORTAL}/komik`,
    icon: "book",
  },
  {
    title: "SenPlay Novel",
    note: "Baca novel",
    href: `${PORTAL}/novel`,
    icon: "pen",
  },
  {
    title: "Discord SenPlay",
    note: "Gabung komunitas kami",
    href: "https://discord.gg/5rCDYCTsG2",
    icon: "chat",
  },
];

const ICONS = {
  home: "M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  play: "M3 5h18v14H3zM10 9l5 3-5 3z",
  film: "M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  book: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14",
  pen: "M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3",
  chat: "M4 4h16v12H9l-5 4zM8 10h.01M12 10h.01M16 10h.01",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "m5 12 5 5 9-10",
};

const TICKER =
  "Anime • Movie • Donghua • Komik • Novel • Gabung Discord SenPlay • ";

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export default function Link() {
  const [light, setLight] = useState(false);
  const [copied, setCopied] = useState("");

  async function copy(href) {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(href);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      window.prompt("Salin link ini:", href);
    }
  }

  return (
    <main className={light ? "hub hub--light" : "hub"}>
      <div className="hub__panel">
        <button
          type="button"
          className="hub__theme"
          onClick={() => setLight(!light)}
        >
          {light ? "Mode gelap" : "Mode terang"}
        </button>

        <div className="hub__ticker" aria-hidden="true">
          <div className="hub__ticker-track">
            <span>{TICKER}</span>
            <span>{TICKER}</span>
          </div>
        </div>

        <img src={logo} alt="Logo SenPlay" className="hub__logo" />
        <h1 className="hub__title">SENPLAY</h1>
        <p className="hub__tagline">Kumpulan link resmi SenPlay</p>

        <ul className="hub__list">
          {LINKS.map((link) => (
            <li
              key={link.href}
              className={
                link.featured ? "hub__card hub__card--featured" : "hub__card"
              }
            >
              <a
                className="hub__link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="hub__icon">
                  <Icon name={link.icon} />
                </span>
                <span>
                  <span className="hub__name">{link.title}</span>
                  <span className="hub__note">{link.note}</span>
                </span>
              </a>
              <button
                type="button"
                className="hub__copy"
                onClick={() => copy(link.href)}
                aria-label={`Salin link ${link.title}`}
              >
                <Icon name={copied === link.href ? "check" : "copy"} />
              </button>
            </li>
          ))}
        </ul>
        <p className="hub__status" role="status">
          {copied ? "Link disalin" : ""}
        </p>
      </div>
    </main>
  );
}
