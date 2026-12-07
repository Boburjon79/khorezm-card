import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="site-wrap">
        <div className="footer-top">
          <div>
            <Link className="brand" href="/"><img src="/khorezm-card/logo.svg" alt="" /><span>KHOREZM<span>CARD</span></span></Link>
            <p className="footer-copy">Xorazmda tayyorlangan shaxsiy metall karta. Har bir detal siz tanlagan uslubda.</p>
          </div>
          <nav className="footer-links" aria-label="Pastki menyu">
            <Link href="/karta-haqida/">Xizmat haqida</Link><Link href="/dizayn/">Dizayn studiyasi</Link><Link href="/savollar/">Savol-javob</Link>
            <a href="https://t.me/QadamboyevBoburjon" target="_blank" rel="noreferrer">Telegram ↗</a>
          </nav>
        </div>
        <div className="footer-bottom"><span>© 2026 Khorezm Card</span><span>Yaxshi o‘ylangan. Puxta ishlangan.</span></div>
      </div>
    </footer>
  );
}
