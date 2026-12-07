import type { Metadata } from "next";
import { CardStudio } from "@/components/CardStudio";

export const metadata: Metadata = { title: "Dizayn studiyasi" };

export default function DesignPage() {
  return <main>
    <section className="page-hero site-wrap studio-hero"><span className="eyebrow">KHOREZM CARD · DIZAYN STUDIYASI</span><h1 className="serif">O‘zingiz tasavvur qiling.<br /><em>Biz birga yaratamiz.</em></h1><p>Rang va yozuvni tanlab, metall kartangizning taxminiy ko‘rinishini jonli ko‘ring. Yakuniy dizayn va narxni Telegramda kelishamiz.</p></section>
    <section className="studio-section"><CardStudio /></section>
    <section className="studio-foot site-wrap"><span>ESLATMA / KO‘RGAZMALI MAKET</span><p>Ekrandagi ko‘rinish yakuniy mahsulotni aynan takrorlamasligi mumkin. Ishlab chiqarishdan oldin tayyor dizayn siz bilan tasdiqlanadi.</p></section>
  </main>;
}
