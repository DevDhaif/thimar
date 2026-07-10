import Image from "next/image";
import QRCode from "qrcode";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { MeshGradient } from "@/components/fx/MeshGradient";
import { SplitReveal } from "@/components/fx/SplitReveal";
import { LinkedinLogo } from "@/components/brand/icons";

function QrCode({ url, size = 150 }: { url: string; size?: number }) {
  const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
  const n = qr.modules.size;
  const data = qr.modules.data;
  const quiet = 2;
  const total = n + quiet * 2;


  const patch = Math.round(n * 0.26);
  const lo = Math.floor((n - patch) / 2);
  const hi = lo + patch;

  const rects: string[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!data[r * n + c]) continue;
      if (r >= lo && r < hi && c >= lo && c < hi) continue;
      rects.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
    }
  }

  return (
    <div className="relative rounded-2xl bg-text p-3 shadow-lg shadow-black/40">
      <svg width={size} height={size} viewBox={`0 0 ${total} ${total}`} shapeRendering="crispEdges" role="img" aria-hidden>
        <path d={rects.join("")} fill="#080B14" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-[26%] items-center justify-center rounded-lg bg-text">
          <LinkedinLogo weight="fill" className="size-full p-0.5 text-[#0A66C2]" />
        </span>
      </span>
    </div>
  );
}

function StoreBadge({
  icon,
  sub,
  store,
}: {
  icon: string;
  sub: string;
  store: string;
}) {
  return (
    <a
      href="#"
      className="inline-flex w-52 items-center gap-3 rounded-2xl border border-glass-b bg-deep-2 px-4 py-2.5 transition-colors hover:border-mint/40"
    >
      <Image src={icon} alt="" aria-hidden unoptimized width={32} height={32} className="size-8 shrink-0" />
      <span className="text-start leading-tight">
        <span className="block text-[0.66rem] uppercase tracking-wide text-muted">{sub}</span>
        <span className="block text-base font-semibold text-text">{store}</span>
      </span>
    </a>
  );
}

export function FinalCta() {
  const t = useTranslations("cta");

  return (
    <section id="cta" className="relative overflow-hidden">
      <MeshGradient className="absolute inset-0 -z-10" intensity={0.95} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-deep to-transparent" />

      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6 lg:py-28">
        <p className="eyebrow text-mint">{t("eyebrow")}</p>
        <SplitReveal text={t("title")} className="display mt-4 text-text" />
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">{t("subtitle")}</p>

        <div className="mx-auto mt-10 inline-flex flex-col items-center gap-6 rounded-card-lg border border-glass-b bg-deep-2/60 p-6 backdrop-blur-md sm:flex-row sm:gap-8 sm:p-7">
          <div className="flex flex-col gap-3">
            <StoreBadge icon="/app-store-svgrepo-com.svg" sub={t("appStoreSub")} store={t("appStore")} />
            <StoreBadge icon="/google-play-svgrepo-com.svg" sub={t("googlePlaySub")} store={t("googlePlay")} />
          </div>

          <div aria-hidden className="hidden h-28 w-px bg-glass-b sm:block" />

          <figure className="flex flex-col items-center gap-2.5">
            <QrCode url={SITE.socials.linkedin} />
            <figcaption className="max-w-[9rem] text-xs leading-snug text-muted">{t("qrLabel")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
