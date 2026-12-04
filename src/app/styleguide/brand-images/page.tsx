import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { taglines } from "@/data/site";
import { photos } from "@/lib/images";
import { JaaliPattern } from "@/components/ui/JaaliPattern";
import { DoilyThali } from "@/components/ui/PlateFrame";
import { WordOrnamentText } from "@/components/ui/WordOrnamentText";

export const metadata: Metadata = { title: "Brand images", robots: { index: false, follow: false } };

/**
 * Development only. The share card (1200×630) and the K monogram, drawn with
 * the site's own fonts, colours and photos, then captured to static files by
 * scripts/render-brand-images.py:
 *   #og          → public/og/kashas-events.jpg
 *   #icon        → src/app/icon.png, apple-icon.png, public/icon-192.png, icon-512.png
 *   #icon-small  → src/app/favicon.ico (16/32/48: bolder K, no keyline)
 *   #ornament    → public/images/ornament/word-field.webp (black text here;
 *                  the script turns it into gold on transparent)
 * The thalis sit at the edges so a centre-square crop (WhatsApp's small
 * preview) still shows the wordmark and the line, whole.
 */
export default function BrandImages() {
  if (process.env.NODE_ENV === "production") notFound();
  // Bodoni's smallest optical size: sturdy hairlines, so the K's arm survives at 16px
  const k = "font-display leading-none text-gold [font-optical-sizing:none] [font-variation-settings:'opsz'_6]";
  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-white">
      <div
        id="og"
        data-tone="ink"
        className="relative isolate h-[630px] w-[1200px] shrink-0 overflow-hidden"
        style={{ background: "#1A1813" }}
      >
        <JaaliPattern opacity={0.06} />
        <div className="absolute top-[45px] -left-[300px] w-[600px]">
          <DoilyThali>
            <Image src={photos.overheadSpread.src} alt="" fill preload sizes="400px" className="object-cover" />
          </DoilyThali>
        </div>
        <div className="absolute top-[45px] -right-[300px] w-[600px]">
          <DoilyThali>
            <Image src={photos.lambLegPilauC.src} alt="" fill preload sizes="400px" className="object-cover" />
          </DoilyThali>
        </div>
        <div className="absolute inset-y-0 left-[300px] flex w-[600px] flex-col items-center justify-center text-center">
          <p className="font-display text-[92px] leading-none font-semibold tracking-[0.26em] text-gold [margin-right:-0.26em]">
            KASHAS
          </p>
          <p className="mt-3 font-sans text-[22px] font-semibold tracking-[0.5em] text-parchment [margin-right:-0.5em]">
            EVENTS
          </p>
          <span className="mt-9 block h-px w-24 bg-gold" />
          <p className="mt-9 max-w-[520px] font-display text-[33px] leading-[1.28] font-normal text-parchment italic">
            {taglines.brand}
          </p>
          <p className="mt-9 font-sans text-[17px] font-semibold tracking-[0.28em] text-saffron uppercase">
            Asian wedding &amp; event caterers
          </p>
        </div>
      </div>

      <div id="ornament" className="mt-10 w-[1600px] bg-white py-2 text-black">
        <WordOrnamentText repeat={4} className="text-lg [&_p]:text-black" />
      </div>

      <div className="mt-10 flex gap-10 p-10">
        <div
          id="icon"
          className="relative flex size-[512px] items-center justify-center"
          style={{ background: "#2F3B26" }}
        >
          <span className="absolute inset-[34px] border-[3px] border-gold/80" />
          <span className={`${k} text-[340px] font-bold`} style={{ transform: "translateY(-6px)" }}>
            K
          </span>
        </div>
        <div
          id="icon-small"
          className="relative flex size-[512px] items-center justify-center"
          style={{ background: "#2F3B26" }}
        >
          <span className={`${k} text-[470px] font-black`} style={{ transform: "translateY(-10px)" }}>
            K
          </span>
        </div>
      </div>
    </div>
  );
}
