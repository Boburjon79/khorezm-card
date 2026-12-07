"use client";

import { useState } from "react";
import { CardMockup } from "@/components/CardMockup";

const finishes = [
  { key: "gold", label: "Oltin rang", color: "#caa962" },
  { key: "black", label: "Qora metall", color: "#343a34" },
  { key: "silver", label: "Kumush", color: "#c9cdc5" },
] as const;

export function CardStudio() {
  const [finish, setFinish] = useState<(typeof finishes)[number]["key"]>("gold");
  const [name, setName] = useState("");

  function continueInTelegram() {
    const finishLabel = finishes.find((item) => item.key === finish)?.label;
    const message = [
      "Assalomu alaykum! Khorezm Card uchun dizayn bo‘yicha maslahatlashmoqchiman.",
      `Tanlagan rangim: ${finishLabel}`,
      `Kartada yoziladigan ism: ${name.trim() || "Hali tanlamadim"}`,
      "Saytdagi 3D maket ko‘rgazmali. Yakuniy dizayn va narxni birga kelishmoqchiman.",
    ].join("\n");
    window.open(`https://t.me/QadamboyevBoburjon?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="site-wrap studio-layout">
      <div className="studio-preview">
        <div className="preview-label"><span>LIVE PREVIEW</span><span>01 — 03</span></div>
        <CardMockup finish={finish} name={name.trim() || "SIZNING ISMINGIZ"} interactive />
        <p className="preview-hint"><span aria-hidden="true">↔</span> Kartani sichqoncha yoki barmoq bilan aylantiring</p>
      </div>
      <div className="studio-controls">
        <span className="eyebrow">01 / SIZNING TANLOVINGIZ</span>
        <h2 className="serif">O‘zingizga<br /><em>moslang.</em></h2>
        <p className="studio-description">Rangni tanlang, kartadagi ismingizni yozing va taxminiy ko‘rinishini aylantirib ko‘ring.</p>
        <label className="form-label">METALL RANGI</label>
        <div className="finish-picker" role="group" aria-label="Metall rangini tanlang">
          {finishes.map((item) => <button className="finish-choice" key={item.key} type="button" aria-pressed={finish === item.key} onClick={() => setFinish(item.key)}><span className="finish-dot" style={{ background: item.color }} />{item.label}</button>)}
        </div>
        <label className="form-label" htmlFor="studio-name">KARTADA YOZILADIGAN ISM</label>
        <input className="field-dark" id="studio-name" value={name} onChange={(event) => setName(event.target.value.slice(0, 26))} placeholder="Masalan, ALI VALIYEV" maxLength={26} />
        <div className="studio-note"><span>i</span><p>Bu ko‘rgazmali 3D maket. Haqiqiy dizayn, material va narxni buyurtma oldidan siz bilan kelishamiz.</p></div>
        <button type="button" className="button studio-submit" onClick={continueInTelegram}>Telegramda davom etish <span aria-hidden="true">↗</span></button>
      </div>
    </div>
  );
}
