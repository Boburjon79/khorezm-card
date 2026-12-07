import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Karta haqida" };

const steps = [
  ["01 / BUYURTMA", "Avval kelishamiz", "Istaklaringizni aytasiz. Karta ko‘rinishi, muddat va narxni tayyorlashdan oldin birga tasdiqlaymiz."],
  ["02 / DIZAYN", "O‘z ko‘rinishingizni tanlang", "Kumush, qora yoki oltin rang. Ism, naqsh yoki o‘zingiz yuborgan rasm asosida dizayn qilamiz."],
  ["03 / TOPSHIRISH", "Tayyorini qo‘lingizga oling", "Tayyorlash odatda 1–2 kun. Xorazm viloyatida yetkazib berish bepul, to‘lovni olganda qilasiz."],
];

export default function AboutPage() {
  return <main>
    <section className="page-hero site-wrap"><span className="eyebrow">MA’LUMOT / KHOREZM CARD</span><h1 className="serif">Kundalik buyum.<br /><em>Shaxsiy ifoda.</em></h1><p>Khorezm Card — mavjud bank kartangiz asosida, metall tashqi korpus va siz tanlagan bezak bilan tayyorlanadigan karta. Xizmat mavjud kartangizning tashqi ko‘rinishini shaxsiylashtiradi.</p></section>
    <div className="site-wrap about-image"><img src="/khorezm-card/assets/images/products/barcelona-gold.jpg" alt="Oltin naqshli metall karta namunasi"/><div><span>KHOREZM CARD · METAL SERIES</span><strong>Mahalliy mahorat.<br/>Aniq kelishuv.</strong></div></div>
    <section className="section site-wrap about-process"><div className="section-heading"><div><span className="eyebrow">XIZMAT TAFSILOTLARI</span><h2 className="serif">G‘oyadan<br /><em>tayyor kartagacha.</em></h2></div><p>Dizayn, qiymat va topshirish muddatini ish boshlashdan oldin kelishib olamiz.</p></div><div className="about-steps">{steps.map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="safety-banner site-wrap"><span>MUHIM</span><p>To‘liq karta raqami, PIN yoki CVV kodini yubormang. Xizmat shartlari va yakuniy narxni buyurtmani tasdiqlashdan oldin so‘rang.</p><Link href="/savollar/">Savollarga o‘tish ↗</Link></section>
  </main>;
}
