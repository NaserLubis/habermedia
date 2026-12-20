import SpotlightCard from './SpotlightCard';

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Diskusi dan Pengajuan',
    description:
      'Anda memilih kebutuhan layanan dan mengisi ringkasan usaha melalui Portal Klien atau WhatsApp dalam hitungan menit.',
    timeline: 'Hari pertama',
  },
  {
    number: '02',
    title: 'Produksi Materi Kreatif',
    description:
      'Tim kami menyusun desain poster, naskah video pendek, atau rancangan halaman situs web agar selaras dengan karakter merek Anda.',
    timeline: 'Siap dalam 48 jam',
  },
  {
    number: '03',
    title: 'Tinjau dan Persetujuan',
    description:
      'Anda memeriksa seluruh tautan berkas pada kalender konten lalu menekan satu tombol persetujuan sebelum materi tayang.',
    timeline: 'Akses penuh 24 jam',
  },
  {
    number: '04',
    title: 'Tayang dan Evaluasi Rutin',
    description:
      'Tim kami menayangkan kampanye serta meninjau performa iklan secara berkala agar anggaran usaha Anda selalu efisien.',
    timeline: 'Setiap tiga hari kerja',
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="cara-kerja"
      className="border-t border-white/[0.12] bg-[#0C0C0E] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/70">
              Tahapan kerja sama yang ringkas dan mudah dipahami
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Empat Langkah Menuju Promosi Usaha yang Tertata
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            Setiap mitra memahami posisi pekerjaan secara jelas mulai dari diskusi awal hingga
            laporan evaluasi bulanan.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step) => (
            <SpotlightCard
              key={step.number}
              className="frame-ticks border border-white/[0.12] bg-black p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/30"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.12] pb-4">
                  <span className="font-mono text-sm font-semibold tabular-nums text-white">
                    {step.number}
                  </span>
                  <span className="inline-block h-2 w-2 bg-[#1D4ED8]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
              <p className="mt-6 border-t border-white/[0.1] pt-4 font-mono text-xs font-medium text-white/70">
                {step.timeline}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
