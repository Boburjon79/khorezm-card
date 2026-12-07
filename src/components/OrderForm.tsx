"use client";

import { useState } from "react";

type Finish = "gold" | "silver" | "black";

const finishes: { id: Finish; label: string; color: string }[] = [
  { id: "gold", label: "Oltin", color: "#c9a86a" },
  { id: "silver", label: "Kumush", color: "#d0d2cc" },
  { id: "black", label: "Qora", color: "#4f554f" },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function OrderForm() {
  const [status, setStatus] = useState("");
  const [finish, setFinish] = useState<Finish>("gold");
  const [fileName, setFileName] = useState("");
  const [artwork, setArtwork] = useState("");
  const [fileError, setFileError] = useState("");
  const [size, setSize] = useState(28);
  const [x, setX] = useState(50);
  const [y, setY] = useState(52);
  const [showBack, setShowBack] = useState(false);

  function selectArtwork(file?: File) {
    setFileError("");
    if (!file) {
      setArtwork("");
      setFileName("");
      return;
    }
    const isSupported = ["image/png", "image/svg+xml"].includes(file.type) || /\.(png|svg)$/i.test(file.name);
    if (!isSupported) {
      setFileError("Faqat PNG yoki SVG fayl tanlang.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Fayl hajmi 5 MB dan oshmasin.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setArtwork(reader.result);
        setFileName(file.name);
      } else {
        setFileError("Faylni ko‘rib bo‘lmadi. Boshqa rasm tanlang.");
      }
    };
    reader.onerror = () => setFileError("Faylni o‘qib bo‘lmadi. Qayta urinib ko‘ring.");
    reader.readAsDataURL(file);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const finishLabel = finishes.find((item) => item.id === finish)?.label;
    const message = [
      "Assalomu alaykum! Khorezm Card uchun buyurtma bermoqchiman.",
      "",
      `Ism-familiya: ${String(data.get("name")).trim()}`,
      `Telefon: ${String(data.get("phone")).trim()}`,
      `Karta rangi: ${finishLabel}`,
      `Dizayn fayli: ${fileName || "Hozircha tanlanmagan"}`,
      `Dizayn o‘lchami: ${fileName ? `${size}%` : "—"}`,
      `Dizayn markazi: X ${x}%, Y ${y}%`,
      `Karta ko‘rinishi: ${showBack ? "Orqa tomon" : "Old tomon"}`,
      `Qo‘shimcha istak: ${String(data.get("notes")).trim() || "Yo‘q"}`,
      "",
      "Iltimos, dizaynni, yakuniy narxni va tayyor bo‘lish vaqtini kelishaylik.",
      fileName ? "Dizayn faylini Telegram xabariga alohida biriktiraman." : "",
    ].filter(Boolean);
    window.open(`https://t.me/QadamboyevBoburjon?text=${encodeURIComponent(message.join("\n"))}`, "_blank", "noopener,noreferrer");
    setStatus("Telegramda tayyor xabar ochildi. Tekshirib, yuboring; dizayn faylini alohida biriktiring.");
  }

  return (
    <div className="order-config-layout">
      <section className="order-card-builder" aria-labelledby="card-preview-heading">
        <div className="order-card-heading">
          <div><span className="eyebrow">SIZNING MAKETINGIZ</span><h2 id="card-preview-heading">Karta ko‘rinishi</h2></div>
          <span className="live-pill"><i /> Jonli ko‘rinish</span>
        </div>

        <div className={`order-card-stage finish-${finish}`}>
          <div className={`order-card-flipper${showBack ? " is-back" : ""}`}>
            <div className="order-card-face order-card-front" role="img" aria-label="Kartaning old tomoni" aria-hidden={showBack}>
              <div className="order-chip" aria-label="Metall chip"><i /><i /><i /><i /><i /><i /></div>
              {artwork && <img className="order-artwork" src={artwork} alt="Kartaga yuklangan dizayn" draggable={false} style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` }} />}
            </div>
            <div className="order-card-face order-card-back" role="img" aria-label="Kartaning orqa tomoni" aria-hidden={!showBack}>
              <div className="order-magstripe" aria-hidden="true" />
              <div className="order-signature-panel" aria-hidden="true"><span /><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="order-back-detail" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>

        <div className="order-card-actions">
          <span>{showBack ? "Kartaning orqa tomoni" : "Kartaning old tomoni"}</span>
          <button className="flip-card-button" type="button" onClick={() => setShowBack((value) => !value)} aria-pressed={showBack}>
            <span aria-hidden="true">⟳</span>{showBack ? "Old tomonini ko‘rish" : "Orqa tomonini ko‘rish"}
          </button>
        </div>

        <div className="artwork-controls">
          <label className="artwork-upload" htmlFor="design-file">
            <span className="upload-icon" aria-hidden="true">＋</span>
            <span className="upload-copy"><strong>{fileName || "PNG yoki SVG yuklang"}</strong><small>Fayl faqat shu maketda ko‘rsatiladi · 5 MB gacha</small></span>
            <span className="upload-browse">Fayl tanlash</span>
            <input id="design-file" type="file" accept="image/png,image/svg+xml,.png,.svg" onChange={(event) => selectArtwork(event.target.files?.[0])} />
          </label>
          {fileError && <p className="upload-error" role="alert">{fileError}</p>}
          {artwork && <button type="button" className="remove-artwork" onClick={() => selectArtwork()}>Rasmni olib tashlash</button>}

          <label className="range-control" htmlFor="art-size"><span><b>Dizayn o‘lchami</b><output>{size}%</output></span><input id="art-size" type="range" min="10" max="64" value={size} onChange={(event) => { const next = Number(event.target.value); setSize(next); setX((current) => clamp(current, Math.ceil(next / 2), 100 - Math.ceil(next / 2))); }} /></label>
          <label className="range-control" htmlFor="art-x"><span><b>Gorizontal joyi</b><output>{x}%</output></span><input id="art-x" type="range" min={Math.ceil(size / 2)} max={100 - Math.ceil(size / 2)} value={x} onChange={(event) => setX(Number(event.target.value))} /></label>
          <label className="range-control" htmlFor="art-y"><span><b>Vertikal joyi</b><output>{y}%</output></span><input id="art-y" type="range" min="9" max="91" value={y} onChange={(event) => setY(Number(event.target.value))} /></label>
        </div>
        <p className="card-preview-note">Old tomonda faqat chip va siz yuklagan rasm ko‘rinadi. Bu raqamli maket, haqiqiy karta dizayni buyurtmadan oldin kelishiladi.</p>
      </section>

      <form className="order-form-new" onSubmit={submit}>
        <div className="form-topline"><span>BUYURTMA MA’LUMOTLARI</span><span>* majburiy</span></div>
        <label className="form-label" htmlFor="customer-name">Ism va familiya *</label>
        <input className="field-dark" id="customer-name" name="name" autoComplete="name" placeholder="Masalan, Ali Valiyev" required maxLength={80} />
        <label className="form-label" htmlFor="customer-phone">Telefon raqamingiz *</label>
        <input className="field-dark" id="customer-phone" name="phone" type="tel" autoComplete="tel" placeholder="+998 90 123 45 67" required pattern="[+0-9() -]{9,20}" />
        <fieldset className="finish-field-new"><legend className="form-label">Metall rangi *</legend><div className="order-finishes">
          {finishes.map((item) => <label key={item.id}><input type="radio" name="finish" value={item.label} checked={finish === item.id} onChange={() => setFinish(item.id)} /><span><i style={{ background: item.color }} />{item.label}</span></label>)}
        </div></fieldset>
        <label className="form-label" htmlFor="order-notes">Qo‘shimcha istak <small>(ixtiyoriy)</small></label>
        <textarea className="field-dark field-textarea" id="order-notes" name="notes" rows={4} maxLength={400} placeholder="Dizayn yoki buyurtma bo‘yicha izohingiz..." />
        <button className="button order-submit" type="submit">Telegramda buyurtmani davom ettirish <span aria-hidden="true">↗</span></button>
        <p className="order-privacy">Xabar Telegramda ochiladi, yuborishni o‘zingiz tasdiqlaysiz. Tanlagan rasmni chatga alohida biriktiring. Karta raqami, PIN yoki CVV yozmang.</p>
        <p className="order-status" role="status" aria-live="polite">{status}</p>
      </form>
    </div>
  );
}
