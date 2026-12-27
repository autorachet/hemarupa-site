import { BookOpen, Mic2, HeartHandshake, GraduationCap } from "lucide-react";

export default function OfferingsPage() {
  const offerings = [
    {
      icon: GraduationCap,
      title: "Universities & Corporate Talks",
      desc: "Presenting timeless Vedic wisdom, leadership ethics, and stress management across colleges, universities, and corporate spaces.",
    },
    {
      icon: BookOpen,
      title: "Bhakti Shastri & Bhakti Vaibhav",
      desc: "Structured scriptural education within ISKCON, guiding serious seekers deeply through the Bhagavad-gita and Srimad-Bhagavatam.",
    },
    {
      icon: Mic2,
      title: "Debate, Dialogue & Culture",
      desc: "Experienced in British Parliamentary and Australasian debating, active in interfaith dialogues, and deeply passionate about languages and traditional arts.",
    },
    {
      icon: HeartHandshake,
      title: "Youth Guidance & De-addiction",
      desc: "Dedicated full-time monastic service offering moral education, anti-addiction counselling, and grounded spiritual mentorship.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
          Preaching &amp; Education
        </p>
        <h1 className="font-serif-editorial mt-3 text-4xl font-semibold text-[#1C1917] md:text-5xl">
          Areas of Service &amp; Speaking
        </h1>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {offerings.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E7E2D8] bg-white p-8 transition hover:border-[#9A6B3E]/50"
            >
              <div className="mb-5 inline-flex rounded-xl bg-[#F3EFE6] p-3 text-[#9A6B3E]">
                <Icon size={22} />
              </div>
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#1C1917]">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}