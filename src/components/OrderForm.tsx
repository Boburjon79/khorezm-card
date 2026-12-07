"use client";

import { useState } from "react";

export function OrderForm() {
  const [status, setStatus] = useState("");
  const [fileName, setFileName] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Assalomu alaykum! Khorezm Card uchun buyurtma bermoqchiman.",
      "",
      `Ism-familiya: ${String(data.get("name")).trim()}`,
      `Telefon: ${String(data.get("phone")).trim()}`,
      `Karta rangi: ${String(data.get("finish"))}`,
      `Kartadagi ism: ${String(data.get("cardName")).trim() || "Ko‘rsatilmagan"}`,
      `Dizayn uchun rasm: ${fileName ? `${fileName} (chatga alohida biriktiraman)` : "Hozircha yo‘q"}`,
      `Qo‘shimcha istak: ${String(data.get("notes")).trim() || "Yo‘q"}`,
      "",
      "Iltimos, yakuniy narx va tayyor bo‘lish vaqtini ayting.",
    ].join("\n");
    window.open(`https://t.me/QadamboyevBoburjon?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setStatus("Telegram chatida tayyor xabar ochildi. Tekshirib, yuborish tugmasini bosing.");
  }

  return (
    <form className="order-form-new" onSubmit={submit}>
      <div className="form-topline"><span>BUYURTMA MA’LUMOTLARI</span><span>* majburiy</span></div>
      <label className="form-label" htmlFor="customer-name">Ism va familiya *</label>
      <input className="field-dark" id="customer-name" name="name" autoComplete="name" placeholder="Masalan, Ali Valiyev" required maxLength={80} />
      <label className="form-label" htmlFor="customer-phone">Telefon raqamingiz *</label>
      <input className="field-dark" id="customer-phone" name="phone" type="tel" autoComplete="tel" placeholder="+998 90 123 45 67" required pattern="[+0-9() -]{9,20}" />
      <fieldset className="finish-field-new"><legend className="form-label">Karta ko‘rinishi *</legend><div className="order-finishes">
        {["Kumush metall", "Qora metall", "Oltin rang metall"].map((item, index) => <label key={item}><input type="radio" name="finish" value={item} defaultChecked={index === 2} /><span>{item}</span></label>)}
      </div></fieldset>
      <label className="form-label" htmlFor="card-name">Kartada yoziladigan ism <small>(ixtiyoriy)</small></label>
      <input className="field-dark" id="card-name" name="cardName" placeholder="Masalan, ALI VALIYEV" maxLength={40} />
      <label className="form-label" htmlFor="design-file">Dizayn uchun rasm <small>(ixtiyoriy)</small></label>
      <label className="file-field" htmlFor="design-file"><span>＋</span><span>{fileName || "Rasm tanlang (JPG, PNG, WEBP)"}</span><input id="design-file" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} /></label>
      <label className="form-label" htmlFor="order-notes">Qo‘shimcha istak <small>(ixtiyoriy)</small></label>
      <textarea className="field-dark field-textarea" id="order-notes" name="notes" rows={3} maxLength={400} placeholder="Dizayn, rang yoki boshqa istaklaringiz..." />
      <button className="button order-submit" type="submit">Telegramda buyurtmani davom ettirish <span aria-hidden="true">↗</span></button>
      <p className="order-privacy">Xabar Telegramda ochiladi, yuborishni o‘zingiz tasdiqlaysiz. Tanlagan rasm chatga alohida biriktiriladi. Karta raqami, PIN yoki CVV yozmang.</p>
      <p className="order-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
