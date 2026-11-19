"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { certificates, type Certificate, type CertificateGroup } from "@/content/certificates";
import type { Locale } from "@/content/projects";
import { DownloadIcon } from "@/components/ui/icons";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { Scramble } from "@/components/ui/Scramble";

/** Tiap grup satu blok baris sendiri: juara lomba, penghargaan PDPI dan KOPASEBA, lalu sisanya. */
const groups: CertificateGroup[] = ["podium", "pdpi", "other"];

export function Certificates() {
  const t = useTranslations("about");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState<LightboxItem | null>(null);

  function show(c: Certificate) {
    setOpen({
      title: c.title[locale],
      subtitle: `${c.issuer} · ${c.date}`,
      description: c.desc?.[locale],
      image: c.image,
      file: c.file,
      extra: c.credentialUrl ? (
        <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-accent">
          {t("certCredential")} ↗
        </a>
      ) : undefined,
    });
  }

  return (
    <>
      <div className="flex flex-col gap-[18px]">
        {groups.map((group) => (
          <ul
            key={group}
            data-cert-group={group}
            className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-[18px] p-0"
          >
            {certificates
              .filter((c) => c.group === group)
              .map((c) => (
                <li key={c.id} className="group relative rounded-[26px] border border-line bg-surface hover-glow">
                  <button
                    type="button"
                    onClick={() => show(c)}
                    aria-haspopup="dialog"
                    className="flex h-full w-full flex-col overflow-hidden rounded-[26px] text-left"
                  >
                    <span className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-2">
                      {c.image && (
                        <Image
                          src={c.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, 380px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                    </span>
                    <span className="flex flex-1 flex-col gap-2 p-5">
                      <span className="flex flex-wrap items-center gap-2">
                        {c.result && (
                          <span className="inline-flex min-h-7 items-center rounded-chip bg-gold px-2.5 text-[12.5px] font-bold text-tile-ink">
                            {c.result[locale]}
                          </span>
                        )}
                        {c.category && (
                          <span className="font-mono text-[11.5px] tracking-[0.06em] text-muted uppercase">
                            {t(`certCats.${c.category}`)} · {c.date.slice(0, 4)}
                          </span>
                        )}
                      </span>
                      <Scramble as="span" className="block font-display text-[19px] leading-[1.2] font-extrabold tracking-[-0.02em]">
                        {c.title[locale]}
                      </Scramble>
                      <span className="text-sm leading-normal text-muted">{c.issuer}</span>
                    </span>
                  </button>
                  {/* Tautan unduh di luar <button> (tautan di dalam tombol tidak valid); sejajar dengan kartu supaya ikut terangkat saat hover. */}
                  <a
                    href={c.file}
                    download
                    aria-label={t("certDownloadLabel", { title: c.title[locale] })}
                    title={t("certDownload")}
                    className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-veil-75 text-tile-ink transition-colors hover:bg-gold"
                  >
                    <DownloadIcon size={18} />
                  </a>
                </li>
              ))}
          </ul>
        ))}
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)} downloadLabel={t("certDownload")} />
    </>
  );
}
