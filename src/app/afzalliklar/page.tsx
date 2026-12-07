import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Afzalliklar" };

const features = [
  ["01", "Siz tanlagan ko‘rinish", "Rang, ism va naqshni o‘zingiz belgilang. Dizayn siz bilan kelishilgandan keyingina tayyorlanadi.", "✳"],
  ["02", "Metall ishlov", "Kumush, qora yoki oltin rang variantlarini tanlang. Yakuniy material imkoniyatlarini buyurtmada aniqlashtiramiz.", "◈"],
  ["03", "Tez tayyorlanadi", "Dizayn va buyurtma tasdiqlangach, odatda 1–2 kun ichida tayyor bo‘ladi.", "◷"],
  ["04", "Olganda to‘lov", "To‘lov kartani qo‘lingizga olganingizda qilinadi. Shartlarni oldindan kelishib olamiz.", "↗"],
  ["05", "Xorazm bo‘ylab yetkazish", "Viloyat ichida yetkazib berish bepul. Manzil va vaqtni buyurtma paytida belgilaymiz.", "⌖"],
  ["06", "Jonli dizayn maketi", "Rang va yozuvni tanlab, saytda taxminiy ko‘rinishini ko‘ring. Yakuniy dizaynni Telegramda tasdiqlang.", "◉"],
];

export default function FeaturesPage() {
  return <main>
    <section className="page-hero site-wrap"><span className="eyebrow">XIZMATNING AFZALLIKLARI</span><h1 className="serif">Shaklda puxta.<br /><em>Tanlovda sizniki.</em></h1><p>Har bir karta buyurtma beruvchi bilan kelishilgan dizayn va xizmat shartlari asosida tayyorlanadi.</p></section>
    <section className="section site-wrap feature-section"><div className="feature-grid">{features.map(([number, title, body, icon]) => <article className="feature-tile" key={number}><div><span>{number} / KH</span><b aria-hidden="true">{icon}</b></div><h2>{title}</h2><p>{body}</p></article>)}</div><p className="feature-note"><span>ⓘ</span> Metall tashqi korpus bank mahsulotining o‘rnini bosmaydi. Chipni ko‘chirish va kartaga ishlov berish shartlarini buyurtmadan oldin sotuvchi bilan tekshiring.</p></section>
    <section className="site-wrap feature-cta"><div><span className="eyebrow">O‘ZINGIZ KO‘RIB KO‘RING</span><h2 className="serif">Rang tanlang.<br /><em>Maketingizni aylantiring.</em></h2></div><Link className="button" href="/dizayn/">Dizayn studiyasini ochish <span>↗</span></Link></section>
  </main>;
}
