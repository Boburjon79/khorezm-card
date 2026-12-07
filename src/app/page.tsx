import type { Metadata } from "next";
import Link from "next/link";
import { CardMockup } from "@/components/CardMockup";

export const metadata: Metadata = { title: "Metallda sizning uslubingiz" };

const products = [
  ["barcelona-gold.jpg", "Oltin naqsh", "Barcelona ruhidagi kompozitsiya"],
  ["porsche-rose-neon.jpg", "Yorug‘lik va metall", "Rose gold, o‘ziga xos ishlov"],
  ["porsche-rose-interior.jpg", "Nozik detal", "Shaxsiy didga mos dizayn"],
  ["porsche-rose-blue.jpg", "Ko‘k aksent", "Zamonaviy va dadil ko‘rinish"],
];

export default function HomePage() {
  return <main>
    <section className="home-hero site-wrap">
      <div className="hero-copy reveal">
        <span className="eyebrow">Xorazmda yaratiladi · Siz uchun</span>
        <h1 className="serif">O‘z uslubingiz.<br /><em>Metallga bitilgan.</em></h1>
        <p>Mavjud kartangiz asosida tayyorlanadigan, xarakteringizga mos metall korpus. Har bir dizayn siz bilan birga kelishiladi.</p>
        <div className="hero-actions"><Link className="button" href="/dizayn/">Dizaynni yaratish <span>↗</span></Link><Link className="hero-secondary" href="/karta-haqida/">Xizmat haqida <span>↓</span></Link></div>
        <div className="hero-facts"><div><strong>200 000 <small>so‘mdan</small></strong><span>Boshlang‘ich narx</span></div><div><strong>1–2 kun</strong><span>Odatdagi tayyorlash</span></div><div><strong>Xorazm</strong><span>Bepul yetkazib berish</span></div></div>
      </div>
      <div className="hero-art reveal reveal-delay"><div className="hero-orbit"/><CardMockup /><span className="hero-side-note">01 / KHOREZM CARD<br />METAL SERIES</span><span className="hero-index">42° 27′ N<br />59° 37′ E</span></div>
      <div className="hero-bottomline"><span>METALLGA ISHLOV BERILDI · XORAZMDA</span><span>01 — 05</span></div>
    </section>

    <section className="ticker-strip" aria-label="Xizmat xususiyatlari"><div className="ticker-track"><span>METALL KARTA</span><b>✳</b><span>SHAXSIY DIZAYN</span><b>✳</b><span>QO‘LINGIZGA OLGANDA TO‘LOV</span><b>✳</b><span>1–2 KUNDA TAYYOR</span><b>✳</b><span>METALL KARTA</span><b>✳</b><span>SHAXSIY DIZAYN</span><b>✳</b><span>QO‘LINGIZGA OLGANDA TO‘LOV</span><b>✳</b></div></section>

    <section className="section site-wrap collection-section">
      <div className="section-heading"><div><span className="eyebrow">01 / NAMUNALAR</span><h2 className="serif">Har birida bir<br /><em>xarakter bor.</em></h2></div><p>Quyidagilar tayyor ishlar namunasi. O‘zingiz yoqtirgan yo‘nalishni tanlab, shaxsiy dizayningizni birga ishlab chiqamiz.</p></div>
      <div className="collection-grid">{products.map(([image, title, caption], index) => <Link className={`collection-card collection-card-${index + 1}`} href="/dizayn/" key={image}><div className="photo-tile"><img src={`/khorezm-card/assets/images/products/${image}`} alt={`${title} — metall karta dizayni`} loading="lazy"/><span className="image-index">0{index + 1}</span><span className="image-arrow">↗</span></div><div className="collection-caption"><div><h3>{title}</h3><p>{caption}</p></div><span>NAMUNA</span></div></Link>)}</div>
      <div className="collection-bottom"><Link className="btn-quiet" href="/dizayn/">O‘z dizayningizni yarating <span>↗</span></Link><span>KO‘RGAZMALI NAMUNALAR · YAKUNIY ISH KELISHILADI</span></div>
    </section>

    <section className="manifesto"><div className="site-wrap manifesto-inner"><span className="eyebrow">MAHALLIY MAHORAT · SHAXSIY YONDASHUV</span><p className="serif">Har kuni yoningizda.<br /><em>Har detalida siz.</em></p><div className="manifesto-foot"><p>Mavjud bank kartangizga mo‘ljallangan metall tashqi ko‘rinish. Xizmat shartlari, narx va dizayn buyurtmadan oldin kelishiladi.</p><Link className="btn-quiet" href="/karta-haqida/">Qanday ishlashini ko‘ring <span>↗</span></Link></div></div><div className="manifesto-mark" aria-hidden="true">خ</div></section>

    <section className="section site-wrap process-section"><div className="section-heading"><div><span className="eyebrow">02 / ODDIY JARAYON</span><h2 className="serif">Uch qadamda<br /><em>o‘zingizniki.</em></h2></div><Link className="btn-quiet" href="/savollar/">Ko‘p so‘raladigan savollar <span>↗</span></Link></div><div className="process-grid"><article><span>01</span><h3>G‘oyangizni ayting</h3><p>Rang, ism va sizga yoqqan namunani tanlang.</p></article><article><span>02</span><h3>Dizaynni kelishing</h3><p>Telegramda yakuniy ko‘rinish, narx va muddatni aniqlashtiramiz.</p></article><article><span>03</span><h3>Tayyorini oling</h3><p>Karta odatda 1–2 kunda tayyor. Xorazm bo‘ylab yetkazish bepul.</p></article></div></section>

    <section className="home-cta site-wrap"><div><span className="eyebrow">SIZNING NAVBATINGIZ</span><h2 className="serif">G‘oyangizni<br /><em>metallga o‘tkazing.</em></h2></div><Link className="button" href="/dizayn/">Dizayn studiyasini ochish <span>↗</span></Link></section>
  </main>;
}
