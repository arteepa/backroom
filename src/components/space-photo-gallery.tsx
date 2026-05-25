"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { SpacePhoto } from "@/lib/space-photos";

type SpacePhotoGalleryProps = {
  photos: SpacePhoto[];
};

export function SpacePhotoGallery({ photos }: SpacePhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  const photoCount = photos.length;
  const activePhoto = photos[activeIndex] ?? photos[0];
  const canNavigate = photoCount > 1;
  const counterLabel = `${activeIndex + 1} / ${photoCount}`;

  function showPreviousPhoto() {
    setActiveIndex((currentIndex) => (currentIndex - 1 + photoCount) % photoCount);
  }

  function showNextPhoto() {
    setActiveIndex((currentIndex) => (currentIndex + 1) % photoCount);
  }

  function openFullscreen(index = activeIndex) {
    setActiveIndex(index);
    setIsFullscreenOpen(true);
  }

  useEffect(() => {
    if (!isFullscreenOpen || photoCount === 0) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsFullscreenOpen(false);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((currentIndex) => (currentIndex - 1 + photoCount) % photoCount);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((currentIndex) => (currentIndex + 1) % photoCount);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreenOpen, photoCount]);

  if (!activePhoto) {
    return null;
  }

  return (
    <section aria-label="Fotos del espacio" className="-mx-4 -mt-8 sm:mx-0 sm:mt-0">
      <div className="relative overflow-hidden border-b border-border bg-surface shadow-sm shadow-black/5 sm:rounded-2xl sm:border">
        <button
          aria-label={`Abrir foto ${counterLabel} en pantalla completa`}
          className="relative block aspect-[4/3] w-full cursor-zoom-in sm:aspect-[16/9] lg:aspect-[21/9]"
          onClick={() => openFullscreen()}
          type="button"
        >
          <Image
            alt={activePhoto.alt}
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src={activePhoto.src}
          />
        </button>

        <div className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {counterLabel}
        </div>

        {canNavigate ? (
          <>
            <CarouselButton
              ariaLabel="Mostrar foto anterior"
              className="left-3"
              direction="previous"
              onClick={showPreviousPhoto}
            />
            <CarouselButton
              ariaLabel="Mostrar siguiente foto"
              className="right-3"
              direction="next"
              onClick={showNextPhoto}
            />
          </>
        ) : null}

      </div>

      {isFullscreenOpen ? (
        <div
          aria-label={`Foto ${counterLabel} en pantalla completa`}
          aria-modal="true"
          className="fixed inset-0 z-[2147483647] flex flex-col bg-black p-4 text-white"
          role="dialog"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold backdrop-blur">
              {counterLabel}
            </span>
            <button
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
              onClick={() => setIsFullscreenOpen(false)}
              type="button"
            >
              Cerrar
            </button>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[auto_1fr_auto] items-center gap-2 py-4">
            {canNavigate ? (
              <FullscreenButton ariaLabel="Foto anterior" direction="previous" onClick={showPreviousPhoto} />
            ) : (
              <span />
            )}

            <figure className="min-w-0">
              <div className="relative h-[72vh] w-full">
                <Image
                  alt={activePhoto.alt}
                  className="object-contain"
                  fill
                  priority
                  sizes="100vw"
                  src={activePhoto.src}
                />
              </div>
              {activePhoto.caption ? (
                <figcaption className="mt-3 text-center text-sm leading-5 text-white/80">
                  {activePhoto.caption}
                </figcaption>
              ) : null}
            </figure>

            {canNavigate ? (
              <FullscreenButton ariaLabel="Foto siguiente" direction="next" onClick={showNextPhoto} />
            ) : (
              <span />
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function CarouselButton({
  ariaLabel,
  className,
  direction,
  onClick,
}: {
  ariaLabel: string;
  className?: string;
  direction: "previous" | "next";
  onClick: () => void;
}) {
  return (
    <button
      aria-label={ariaLabel}
      className={cn(
        "absolute top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-xl font-bold text-white backdrop-blur transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white",
        className,
      )}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      type="button"
    >
      {direction === "previous" ? "‹" : "›"}
    </button>
  );
}

function FullscreenButton({
  ariaLabel,
  direction,
  onClick,
}: {
  ariaLabel: string;
  direction: "previous" | "next";
  onClick: () => void;
}) {
  return (
    <button
      aria-label={ariaLabel}
      className="flex size-10 items-center justify-center rounded-full bg-white/10 text-3xl font-bold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white sm:size-12"
      onClick={onClick}
      type="button"
    >
      {direction === "previous" ? "‹" : "›"}
    </button>
  );
}
