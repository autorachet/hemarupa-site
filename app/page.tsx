"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryPhotos = [
  "/images/gallery/1.jpg",
  "/images/gallery/2.jpg",
  "/images/gallery/3.jpg",
  "/images/gallery/4.jpg",
  "/images/gallery/5.jpg",
  "/images/gallery/6.jpg",
];

export default function Home() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryPhotos.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <div>
      {/* HERO SECTION WITH GEV LANDSCAPE */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/gev-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/85 via-[#FAF8F4]/55 to-[#FAF8F4]/20" />

        <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
                Monk &bull; Educator &bull; Speaker &bull; Rural Empowerment Leader
              </p>
              <h1 className="font-serif-editorial text-4xl font-semibold leading-[1.12] text-[#1C1917] sm:text-5xl md:text-6xl">
                Bringing timeless Vedic wisdom to classrooms, campuses, and communities.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#44403C] md:text-lg">
                An engineer-turned-monk serving with ISKCON Govardhan Ecovillage.
                Guiding youth, corporate leaders, and over 12,000 rural students
                through spiritual insight, moral education, and compassionate service.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/invite"
                  className="rounded-full bg-[#1C1917] px-7 py-3.5 text-sm font-medium text-[#FAF8F4] transition hover:bg-[#9A6B3E]"
                >
                  Invite for a Session
                </Link>
                <Link
                  href="/journey"
                  className="rounded-full border border-[#1C1917]/30 bg-[#FAF8F4]/60 px-7 py-3.5 text-sm font-medium text-[#1C1917] backdrop-blur-sm transition hover:border-[#9A6B3E] hover:text-[#9A6B3E]"
                >
                  Read His Journey
                </Link>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#EFEAE1] shadow-xl">
                <img
                  src="/images/portrait.png"
                  alt="Hemarūpa Caitanya Dāsa"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE STRIP */}
      <section className="border-y border-[#E7E2D8] bg-[#F3EFE6] py-12">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-serif-editorial text-2xl italic leading-relaxed text-[#292524] md:text-3xl">
            &ldquo;Serving society through Hari Katha, Hari Kirtan, and Hari
            Prasad—bridging modern education with timeless spiritual values.&rdquo;
          </p>
        </div>
      </section>

      {/* QUICK LINKS TO OTHER PAGES */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/journey"
            className="group rounded-2xl border border-[#E7E2D8] bg-white p-8 transition hover:border-[#9A6B3E]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B3E]">
              Biography
            </p>
            <h2 className="font-serif-editorial mt-2 text-2xl font-semibold">
              The Journey
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              From Electrical Engineering in Malaysia to full-time monastic service in India.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#9A6B3E]">
              Explore <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            href="/offerings"
            className="group rounded-2xl border border-[#E7E2D8] bg-white p-8 transition hover:border-[#9A6B3E]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B3E]">
              Speaking &amp; Teaching
            </p>
            <h2 className="font-serif-editorial mt-2 text-2xl font-semibold">
              Offerings
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              University seminars, corporate workshops, Bhakti Shastri, and youth mentoring.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#9A6B3E]">
              Explore <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            href="/impact"
            className="group rounded-2xl border border-[#E7E2D8] bg-white p-8 transition hover:border-[#9A6B3E]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B3E]">
              Govardhan Ecovillage
            </p>
            <h2 className="font-serif-editorial mt-2 text-2xl font-semibold">
              Rural Impact
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              Empowering 90+ schools and 12,000+ students across Palghar district.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#9A6B3E]">
              Explore <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* EVENTS & PREACHING GALLERY */}
      <section className="border-t border-[#E7E2D8] bg-[#F3EFE6]/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
              Gallery
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#1C1917] md:text-4xl">
              Glimpses of Preaching &amp; Service
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((src, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#EFEAE1] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#9A6B3E]"
              >
                <img
                  src={src}
                  alt={`Gallery photo ${index + 1}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 cursor-pointer rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/25"
          >
            <X size={26} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25"
          >
            <ChevronLeft size={28} />
          </button>

          <img
            src={galleryPhotos[selectedIndex]}
            alt={`Gallery photo ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
}