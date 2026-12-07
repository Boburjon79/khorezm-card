import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Ko‘p so‘raladigan savollar" };

const questions = [
  ["Metall karta qanday ishlaydi?", "Mavjud bank kartangiz asosida metall tashqi korpus tayyorlanadi. Chipni ko‘chirish va mosligini sotuvchi bilan oldindan aniqlashtiring. Bank karta raqami, PIN yoki CVV yubormang."],
  ["Buyurtmam qachon tayyor bo‘ladi?", "Dizayn va buyurtma tasdiqlangandan so‘ng odatda 1–2 kun ichida. Aniq muddatni buyurtma paytida kelishamiz."],
  ["Narxga nima ta’sir qiladi?", "Boshlang‘ich narx 200 000 so‘m. Yakuniy qiymat metall turi, rang va dizayn talabiga qarab o‘zgarishi mumkin. Narxni tasdiqlashdan oldin kelishib oling."],
  ["To‘lovni qachon qilaman?", "To‘lov kartani qo‘lingizga olganingizda qilinadi. Buyurtma tasdiqlanishidan oldin to‘lov tafsilotlarini kelishamiz."],
  ["Qayerlarga yetkazib beriladi?", "Xorazm viloyati ichida yetkazish bepul. Manzil va vaqtni buyurtma paytida kelishib olamiz."],
  ["Dizayn uchun rasm yuborsam bo‘ladimi?", "Ha. Buyurtma xabari Telegramda ochilgach, rasmni chatga o‘zingiz alohida biriktiring."],
];

export default function QuestionsPage() {
  return <main>
    <section className="page-hero site-wrap"><span className="eyebrow">YORDAM / SAVOL-JAVOB</span><h1 className="serif">Qaror qilishdan<br /><em>oldin bilib oling.</em></h1><p>Narx, tayyorlash va xizmat haqida ko‘p so‘raladigan savollarga javoblar.</p></section>
    <section className="site-wrap faq-layout"><div className="faq-aside"><span>FAQ / 2026</span><p>Yana savol qoldimi?</p><a href="https://t.me/QadamboyevBoburjon" target="_blank" rel="noreferrer">Telegramda yozing ↗</a></div><div className="faq-list-new">{questions.map(([question, answer], index) => <details key={question}><summary><span className="faq-number">0{index + 1}</span>{question}<b aria-hidden="true">+</b></summary><p>{answer}</p></details>)}</div></section>
    <section className="site-wrap faq-warning"><span>HIMOYA UCHUN ESLATMA</span><p>Hech qachon to‘liq bank karta raqamingizni, PIN-kodingizni yoki CVV’ni Telegram orqali yubormang.</p><Link href="/buyurtma/">Buyurtma sahifasiga <span>↗</span></Link></section>
  </main>;
}
