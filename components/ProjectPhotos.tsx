import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { PortfolioPhoto } from "@/lib/portfolio";

/** A small grid of real project photos for service and location pages. */
export function ProjectPhotos({
  title,
  intro,
  photos,
  aspect = "4/5",
  columns = 3,
}: {
  title: string;
  intro?: ReactNode;
  photos: PortfolioPhoto[];
  /** Tile crop. Existing sections stay portrait 4:5 unless a page opts into 4:3. */
  aspect?: "4/5" | "4/3";
  /** Large-screen columns. Existing sections stay at 3 unless a page opts into 2. */
  columns?: 2 | 3;
}) {
  return (
    <div className="card-float p-8">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      {intro && <div className="mt-4 text-muted leading-relaxed">{intro}</div>}
      <div
        className={
          columns === 2
            ? "mt-6 grid gap-4 sm:grid-cols-2"
            : "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {photos.map((photo) => {
          const media = (
            <>
              <div className={aspect === "4/3" ? "relative aspect-[4/3]" : "relative aspect-[4/5]"}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes={
                    aspect === "4/3"
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  }
                />
              </div>
              <figcaption className="border-t border-border bg-card px-3 py-2 text-xs text-muted">
                {photo.caption}
              </figcaption>
            </>
          );
          if (!photo.href) {
            return (
              <figure key={photo.src} className="overflow-hidden rounded-lg border border-border">
                {media}
              </figure>
            );
          }
          return (
            <Link
              key={photo.src}
              href={photo.href}
              className="block overflow-hidden rounded-lg border border-border"
            >
              <figure>{media}</figure>
            </Link>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">
        <Link href="/gallery/" className="text-accent hover:underline">
          See more of our work in the portfolio
        </Link>
        .
      </p>
    </div>
  );
}
