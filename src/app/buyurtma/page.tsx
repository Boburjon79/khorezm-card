import type { Metadata } from "next";
import { OrderForm } from "@/components/OrderForm";

export const metadata: Metadata = { title: "Buyurtma berish" };

export default function OrderPage() {
  return <main className="order-page">
    <section className="page-hero site-wrap order-page-hero">
      <span className="eyebrow">04 / BUYURTMA</span>
      <h1 className="serif">Avval ko‘ring.<br /><em>Keyin kelishing.</em></h1>
      <p>Rasmingizni kartada joylashtirib ko‘ring. Rang va ko‘rinishni tanlaganingizdan so‘ng, buyurtmani Telegramda davom ettirasiz.</p>
    </section>

    <section className="site-wrap order-builder-section" aria-label="Karta dizayni va buyurtma formasi">
      <OrderForm />
    </section>

    <section className="site-wrap order-info-grid" aria-label="Buyurtma tafsilotlari">
      <div className="order-info-card order-steps-card">
        <span className="eyebrow">BUYURTMA QANDAY ISHLAYDI</span>
        <div className="order-step"><b>01</b><span>Rang va dizaynni tanlang</span></div>
        <div className="order-step"><b>02</b><span>Telegramda yakuniy ko‘rinish va narxni kelishing</span></div>
        <div className="order-step"><b>03</b><span>Tayyor kartani olib, to‘lov qiling</span></div>
      </div>
      <div className="order-info-card order-price-card">
        <span>BOSHLANG‘ICH NARX</span><strong>200 000 <small>so‘m</small></strong>
        <p>Yakuniy narx metall va dizayn kelishilgach aniqlanadi.</p>
      </div>
      <div className="order-info-card order-delivery-card">
        <span className="delivery-icon" aria-hidden="true">↗</span>
        <div><b>Xorazm bo‘ylab bepul yetkazish</b><small>Odatda 1–2 kunda tayyorlanadi.</small></div>
      </div>
      <a className="order-info-card order-contact-card" href="tel:+998996084025">
        <span>Savolingiz bormi?</span><strong>+998 99 608 4025</strong><small>Qo‘ng‘iroq qilish <b aria-hidden="true">↗</b></small>
      </a>
    </section>
  </main>;
}
