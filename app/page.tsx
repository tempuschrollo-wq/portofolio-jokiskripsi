"use client";

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileText,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type RescueOption = {
  title: string;
  time: string;
  price: string;
  description: string;
  points: string[];
};

type CaseItem = {
  before: string;
  after: string;
};

const WHATSAPP_NUMBER = "6285161795577";

const OPTIONS: RescueOption[] = [
  {
    title: "Rapihin Tugas",
    time: "24-48 jam",
    price: "Mulai Rp75k",
    description:
      "Untuk file yang idenya sudah ada, tapi struktur, bahasa, dan formatnya masih berantakan.",
    points: ["Susun ulang alur", "Proofreading bahasa", "Rapikan format dokumen"],
  },
  {
    title: "Parafrase Aman",
    time: "1-2 hari",
    price: "Mulai Rp90k",
    description:
      "Untuk tulisan yang perlu dibuat lebih natural, tidak kaku, dan tetap sesuai maksud awal.",
    points: ["Parafrase per bagian", "Tone akademik", "Cek kalimat berulang"],
  },
  {
    title: "PPT Deadline",
    time: "24-72 jam",
    price: "Mulai Rp125k",
    description:
      "Untuk materi panjang yang perlu diubah jadi slide presentasi yang jelas dan enak dibawakan.",
    points: ["Ringkas materi", "Susun flow presentasi", "Desain slide clean"],
  },
];

const CASES: CaseItem[] = [
  {
    before: "File 12 halaman, paragraf loncat-loncat, daftar pustaka beda format.",
    after: "Struktur dibuat runtut, transisi diperhalus, sitasi diseragamkan.",
  },
  {
    before: "Materi presentasi masih copy-paste dari makalah dan terlalu penuh.",
    after: "Diubah jadi 10 slide ringkas dengan poin bicara yang jelas.",
  },
  {
    before: "Deadline besok, tugas sudah ada isi tapi bahasanya masih mentah.",
    after: "Bahasa dirapikan, typo dibersihkan, format final siap dikirim.",
  },
];

const QUICK_NEEDS = [
  "Makalah masih acak",
  "Butuh parafrase",
  "PPT belum jadi",
  "Daftar pustaka kacau",
  "Deadline besok",
  "Butuh proofread",
];

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function WhatsAppButton({
  children,
  message,
  variant = "primary",
}: {
  children: React.ReactNode;
  message: string;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-lime-300 text-black hover:bg-white"
      : "border border-white/15 bg-black/35 text-white hover:bg-white/10";

  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-4 text-sm font-black uppercase transition ${styles}`}
    >
      {children}
    </a>
  );
}

function RescueCard({ option }: { option: RescueOption }) {
  return (
    <article className="rounded-lg border border-white/12 bg-zinc-950 p-5 shadow-xl shadow-black/25">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black text-lime-200">{option.time}</p>
          <h3 className="mt-2 text-2xl font-black">{option.title}</h3>
        </div>
        <p className="rounded-lg bg-white px-3 py-2 text-sm font-black text-black">
          {option.price}
        </p>
      </div>

      <p className="mt-4 text-sm leading-6 text-white/65">{option.description}</p>

      <div className="mt-5 space-y-2">
        {option.points.map((point) => (
          <div key={point} className="flex items-start gap-2 text-sm text-white/75">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-200" />
            <span>{point}</span>
          </div>
        ))}
      </div>

      <WhatsAppButton
        message={`Halo kak, aku butuh bantuan ${option.title}. Deadline aku: `}
        variant="secondary"
      >
        Tanya paket ini
        <ArrowRight className="h-4 w-4" />
      </WhatsAppButton>
    </article>
  );
}

export default function DeadlineRescueDemo() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 rounded border border-white/15 bg-black/70 px-3 py-2 text-xs font-black uppercase text-white/65 backdrop-blur">
        demo by mowen.solutions
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/88 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2 text-lg font-black">
            <AlertTriangle className="h-5 w-5 text-lime-200" />
            Deadline Rescue
          </a>
          <WhatsAppButton
            message="Halo kak, aku mau cek apakah tugasku masih bisa dibantu."
            variant="secondary"
          >
            Cek slot
          </WhatsAppButton>
        </nav>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85"
          alt="Meja belajar dengan laptop dan catatan"
          className="absolute inset-0 h-full w-full object-cover opacity-42"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/76 to-black/20" />

        <div className="relative mx-auto grid min-h-[72vh] max-w-7xl content-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-lg border border-lime-200/35 bg-black/45 px-3 py-2 text-xs font-black uppercase text-lime-100">
              <Clock3 className="h-4 w-4" />
              Buat deadline yang mulai ngejar
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-none sm:text-7xl">
              File tugas masih berantakan, tapi harus dikumpul cepat?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Kirim brief, file, dan deadline. Kami bantu rapikan struktur,
              bahasa, format, atau slide supaya tugasmu lebih siap dikumpulkan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message="Halo kak, tugasku deadline mepet. Aku mau cek bisa dibantu atau tidak.">
                Kirim brief sekarang
                <MessageCircle className="h-4 w-4" />
              </WhatsAppButton>
              <a
                href="#paket"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-black/35 px-5 py-4 text-sm font-black uppercase text-white transition hover:bg-white/10"
              >
                Lihat bantuan
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="self-end border-l border-white/15 pl-5">
            <p className="text-sm font-black uppercase text-lime-100">
              Yang sering masuk malam-malam
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {QUICK_NEEDS.map((need) => (
                <div
                  key={need}
                  className="rounded-lg border border-white/12 bg-black/45 px-4 py-3 text-sm font-bold text-white/80 backdrop-blur"
                >
                  {need}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="paket"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mb-6 grid gap-4 border-b border-white/10 pb-6 md:grid-cols-[1fr_0.85fr] md:items-end">
          <div>
            <p className="text-xs font-black uppercase text-lime-200">
              Pilih mode rescue
            </p>
            <h2 className="mt-2 text-4xl font-black">
              Bantuan yang jelas, bukan paket asal jadi.
            </h2>
          </div>
          <p className="text-sm leading-6 text-white/65">
            Harga final tergantung jumlah halaman, tingkat revisi, format, dan
            deadline. Demo ini dibuat supaya calon client tahu ekspektasinya
            sebelum chat.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {OPTIONS.map((option) => (
            <RescueCard key={option.title} option={option} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase text-lime-200">
            Before after
          </p>
          <h2 className="mt-2 text-4xl font-black">
            Biar kelihatan bedanya, bukan cuma janji.
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/65">
            Bagian ini bikin jasa terasa lebih nyata karena calon client melihat
            masalah yang mirip dengan kondisi mereka.
          </p>
        </div>

        <div className="grid gap-4">
          {CASES.map((item, index) => (
            <article
              key={item.before}
              className="grid gap-3 rounded-lg border border-white/10 bg-zinc-950 p-4 md:grid-cols-[1fr_auto_1fr]"
            >
              <div>
                <p className="text-xs font-black uppercase text-white/40">
                  Sebelum
                </p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  {item.before}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center self-center rounded-lg bg-lime-300 text-sm font-black text-black">
                {index + 1}
              </div>
              <div>
                <p className="text-xs font-black uppercase text-lime-200">
                  Setelah
                </p>
                <p className="mt-2 text-sm leading-6 text-white/78">
                  {item.after}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: FileText,
              title: "Kirim file apa adanya",
              body: "Draft kasar, materi kelas, guideline dosen, atau contoh format bisa dikirim dulu.",
            },
            {
              icon: ShieldCheck,
              title: "Tetap bantuan belajar",
              body: "Kami bantu struktur, bahasa, format, dan pemahaman. Arah isi tetap dari client.",
            },
            {
              icon: Sparkles,
              title: "Final lebih presentable",
              body: "Output dibuat lebih rapi supaya enak dibaca, dipresentasikan, atau dikumpulkan.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-5"
            >
              <item.icon className="h-6 w-6 text-lime-200" />
              <h3 className="mt-4 text-xl font-black">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/65">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-lg border border-lime-200/25 bg-lime-200/10 p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-black uppercase text-lime-100">
              Untuk versi custom
            </p>
            <h2 className="mt-2 text-4xl font-black">
              Tinggal ganti nama brand, harga, nomor WA, dan contoh kasus.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Cocok buat jasa proofreading, bimbingan tugas, deck presentasi,
              tutor private, atau academic support yang mau kelihatan lebih
              siap closing.
            </p>
          </div>
          <WhatsAppButton message="Halo kak, aku mau order website Deadline Rescue seperti demo ini.">
            Order demo custom
            <MessageCircle className="h-4 w-4" />
          </WhatsAppButton>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/92 px-4 py-3 backdrop-blur sm:hidden">
        <WhatsAppButton message="Halo kak, aku mau cek slot Deadline Rescue.">
          Cek slot via WhatsApp
        </WhatsAppButton>
      </div>
    </main>
  );
}
