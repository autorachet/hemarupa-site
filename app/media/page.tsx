import { Play, Camera, MessageCircle, Mail, ArrowUpRight } from "lucide-react";

export default function MediaPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
          Watch &amp; Follow
        </p>
        <h1 className="font-serif-editorial mt-3 text-4xl font-semibold text-[#1C1917] md:text-5xl">
          Stay Connected Online
        </h1>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href="https://www.youtube.com/@HemarupaChaitanyaDasa"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-2xl border border-[#E7E2D8] bg-white p-6 transition hover:border-[#9A6B3E]"
        >
          <div className="flex items-center gap-4">
            <Play className="text-[#9A6B3E]" size={24} />
            <div>
              <p className="font-medium text-[#1C1917]">YouTube</p>
              <p className="text-xs text-[#78716C]">Talks &amp; Classes</p>
            </div>
          </div>
          <ArrowUpRight size={18} className="text-[#78716C]" />
        </a>

        <a
          href="https://www.instagram.com/hemarupa_chaitanya_dasa?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-2xl border border-[#E7E2D8] bg-white p-6 transition hover:border-[#9A6B3E]"
        >
          <div className="flex items-center gap-4">
            <Camera className="text-[#9A6B3E]" size={24} />
            <div>
              <p className="font-medium text-[#1C1917]">Instagram</p>
              <p className="text-xs text-[#78716C]">Daily Reflections</p>
            </div>
          </div>
          <ArrowUpRight size={18} className="text-[#78716C]" />
        </a>

        <a
          href="https://wa.me/9188796357341"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-2xl border border-[#E7E2D8] bg-white p-6 transition hover:border-[#9A6B3E]"
        >
          <div className="flex items-center gap-4">
            <MessageCircle className="text-[#9A6B3E]" size={24} />
            <div>
              <p className="font-medium text-[#1C1917]">WhatsApp</p>
              <p className="text-xs text-[#78716C]">Direct Message</p>
            </div>
          </div>
          <ArrowUpRight size={18} className="text-[#78716C]" />
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=hcd.jps@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-2xl border border-[#E7E2D8] bg-white p-6 transition hover:border-[#9A6B3E]"
        >
          <div className="flex items-center gap-4">
            <Mail className="text-[#9A6B3E]" size={24} />
            <div>
              <p className="font-medium text-[#1C1917]">Email</p>
              <p className="text-xs text-[#78716C]">hcd.jps@gmail.com</p>
            </div>
          </div>
          <ArrowUpRight size={18} className="text-[#78716C]" />
        </a>
      </div>
    </section>
  );
}