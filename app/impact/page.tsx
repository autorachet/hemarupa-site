import { MapPin, ArrowUpRight } from "lucide-react";

export default function ImpactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="rounded-3xl bg-[#1C1917] p-8 text-[#FAF8F4] md:p-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A373]">
              <MapPin size={14} />
              Galtare, Wada, Palghar
            </div>
            <h1 className="font-serif-editorial mt-3 text-3xl font-semibold md:text-5xl">
              Govardhan Ecovillage &amp; Rural Education Initiatives
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#D6D3D1] md:text-base">
              Currently serving with ISKCON Govardhan Ecovillage, he manages
              Education Initiatives under{" "}
              <strong>Govardhan Rural Development (GRD)</strong>. Reaching
              villagers, children, and schools across Palghar district, the
              program blends modern STEM skills—Science, Maths, Electronics,
              Coding, and IQ—with strong moral values for students from 1st to
              11th standard.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="https://www.ecovillage.org.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#44403C] px-5 py-2.5 text-sm text-[#FAF8F4] transition hover:border-[#D4A373] hover:text-[#D4A373]"
              >
                Govardhan Ecovillage <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.grd.org.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#44403C] px-5 py-2.5 text-sm text-[#FAF8F4] transition hover:border-[#D4A373] hover:text-[#D4A373]"
              >
                Govardhan Rural Development <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-5">
            <div className="rounded-2xl border border-[#292524] bg-[#262220] p-6">
              <p className="font-serif-editorial text-4xl font-semibold text-[#D4A373]">
                90+
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[#A8A29E]">
                Schools Reached
              </p>
            </div>
            <div className="rounded-2xl border border-[#292524] bg-[#262220] p-6">
              <p className="font-serif-editorial text-4xl font-semibold text-[#D4A373]">
                12,000+
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[#A8A29E]">
                Students Impacted
              </p>
            </div>
            <div className="col-span-2 rounded-2xl border border-[#292524] bg-[#262220] p-6">
              <p className="font-serif-editorial text-2xl font-semibold text-[#FAF8F4]">
                1st – 11th Standard
              </p>
              <p className="mt-1 text-xs text-[#A8A29E]">
                Science &bull; Maths &bull; Electronics &bull; Coding &bull; IQ &bull; Moral Values
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}