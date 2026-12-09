import { useState } from "react";
import { logo, logoLight, footDeco, wave, fb, ig, yt, tt } from "../assets";
import { links } from "../data";

export function Header({ page, cart }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="container nav">
        <a href="#home">
          <img className="brand" src={logo} alt="Pizza Paradise" />
        </a>
        <button
          className="toggler"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <ul
          className={"nav-links" + (open ? " open" : "")}
          onClick={() => setOpen(false)}
        >
          {links.map(([id, label]) => (
            <li key={id}>
              <a className={page === id ? "active" : ""} href={"#" + id}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a className="btn btn-orange btn-sm" href="#menu">
              Order Now →{cart > 0 && ` (${cart})`}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <img className="foot-wave" src={wave} alt="" />
      <img className="foot-deco" src={footDeco} alt="" />
      <div className="container grid foot-grid">
        <div>
          <img className="foot-logo" src={logoLight} alt="Pizza Paradise" />
          <p>Good Food. Good Mood.</p>
          <div className="socials">
            {[fb, ig, yt, tt].map((s, i) => (
              <img key={i} src={s} alt="" />
            ))}
          </div>
        </div>
        <div>
          <h6>Quick Links</h6>
          <ul>
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={"#" + id}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h6>Contact Us</h6>
          <ul>
            <li>☎ +880 1234 567890</li>
            <li>✉ hello@pizzaparadise.com</li>
            <li>⚲ Chittagong, Bangladesh</li>
          </ul>
        </div>
      </div>
      <p className="container copy">
        © 2026 Pizza Paradise. All Rights Reserved. <span>♥</span>
      </p>
    </footer>
  );
}
