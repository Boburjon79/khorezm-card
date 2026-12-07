import type { Metadata } from "next";
import Link from "next/link";
import { OrderForm } from "@/components/OrderForm";

export const metadata: Metadata = { title: "Buyurtma berish" };

export default function OrderPage() {
  return <main className="order-page">
    <section className="page-hero site-wrap order-page-hero"><span className="eyebrow">04 / BUYURTMA</span><h1 className="serif">Sizning kartangiz.<br /><em>Sizning hikoyangiz.</em></h1><p>Ma’lumotlarni qoldiring. Telegramda tayyor xabar ochiladi — yakuniy dizayn, narx va muddatni birga kelishamiz.</p></section>
    <section className="site-wrap order-layout">
      <div className="order-aside"><div className="order-aside-card"><span className="eyebrow">BUYURTMA QANDAY ISHLAYDI</span><div className="order-step"><b>01</b><span>Ma’lumot va rangni tanlang</span></div><div className="order-step"><b>02</b><span>Telegramda dizaynni kelishing</span></div><div className="order-step"><b>03</b><span>Tayyor kartani olib, to‘lov qiling</span></div></div><div className="order-price"><span>BOSHLANG‘ICH NARX</span><strong>200 000 <small>so‘m</small></strong><p>Yakuniy narx metall va dizaynga bog‘liq.</p></div><div className="delivery-small"><span>↗</span><div><b>Xorazm bo‘ylab bepul yetkazish</b><small>Odatda 1–2 kunda tayyorlanadi.</small></div></div><div className="contact-small"><span>Savolingiz bormi?</span><a href="tel:+998996084025">+998 99 608 4025</a></div><Link className="btn-quiet" href="/dizayn/">Avval dizaynni ko‘ring <span>↗</span></Link></div>
      <OrderForm />
    </section>
  </main>;
}
