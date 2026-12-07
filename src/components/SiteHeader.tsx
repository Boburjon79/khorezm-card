"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/", "Bosh sahifa"],
  ["/karta-haqida/", "Karta haqida"],
  ["/afzalliklar/", "Afzalliklar"],
  ["/savollar/", "Savollar"],
  ["/dizayn/", "Dizayn studiyasi"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <div className="site-wrap topbar-inner">
        <Link className="brand" href="/" aria-label="Khorezm Card bosh sahifa" onClick={() => setOpen(false)}>
          <img src="/khorezm-card/logo.svg" alt="" />
          <span>KHOREZM<span>CARD</span></span>
        </Link>
        <nav className={`nav-links${open ? " is-open" : ""}`} aria-label="Asosiy menyu">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href || (href !== "/" && pathname.startsWith(href)) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <Link className="header-cta" href="/buyurtma/">Buyurtma berish <span aria-hidden="true">↗</span></Link>
        <button className="mobile-menu-button" aria-label={open ? "Menyuni yopish" : "Menyuni ochish"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
    </header>
  );
}
