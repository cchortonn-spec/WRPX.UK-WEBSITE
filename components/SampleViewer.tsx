"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export type SampleFinish = {
  code: string;
  name: string;
  type: string;
  file: string;
  uses: string;
};

const SWATCH_DIR = "/images/vinyl-finish-samples/coverstyl";

export function SampleViewer({ finishes }: { finishes: SampleFinish[] }) {
  const types = ["All", ...Array.from(new Set(finishes.map((finish) => finish.type)))];
  const [filter, setFilter] = useState("All");
  const [activeCode, setActiveCode] = useState(finishes[0].code);

  const visible = filter === "All" ? finishes : finishes.filter((finish) => finish.type === filter);
  const active = finishes.find((finish) => finish.code === activeCode) ?? finishes[0];
  const sampleMessage = `Hi WRPX, please can I get a physical sample of Cover Styl ${active.code} ${active.name} for a commercial project.`;

  return (
    <div className="cm-viewer">
      <div className="cm-viewer-preview">
        <Image
          key={active.code}
          src={`${SWATCH_DIR}/${active.file}`}
          alt={`Cover Styl ${active.code} ${active.name} architectural vinyl sample, close-up`}
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className="cm-viewer-image"
        />
        <div className="cm-viewer-label">
          <span className="cm-viewer-code">Cover Styl {active.code}</span>
          <span className="cm-viewer-name">{active.name}</span>
        </div>
      </div>

      <div>
        <div className="cm-filter-row" role="tablist" aria-label="Filter finishes">
          {types.map((type) => (
            <button
              key={type}
              type="button"
              role="tab"
              aria-selected={filter === type}
              className={`cm-filter${filter === type ? " cm-filter-active" : ""}`}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="cm-chip-grid">
          {visible.map((finish) => (
            <button
              key={finish.code}
              type="button"
              className={`cm-chip${finish.code === active.code ? " cm-chip-active" : ""}`}
              onClick={() => setActiveCode(finish.code)}
              aria-label={`Preview Cover Styl ${finish.code} ${finish.name}`}
              aria-pressed={finish.code === active.code}
            >
              <Image
                src={`${SWATCH_DIR}/${finish.file}`}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>

        <div className="cm-viewer-details">
          <p className="kw-kicker">{active.type}</p>
          <p className="mt-1 text-xl font-bold text-foreground">
            {active.name} <span className="text-muted font-medium">· {active.code}</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            <span className="text-foreground font-semibold">Works well on:</span> {active.uses}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(sampleMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="kw-btn-primary"
            >
              <WhatsAppIcon className="h-5 w-5" /> Request this sample
            </a>
            <Link href="/contact/" className="kw-btn-ghost">
              Ask about a finish <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted">
            Screen colours vary. We bring or post the physical sample so you can approve it in your own light.
          </p>
        </div>
      </div>
    </div>
  );
}
