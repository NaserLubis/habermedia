const SUPPORTING_STORIES = [
  {
    quote:
      'Tim HABER MEDIA membantu menata foto produk serta tampilan situs web kami hingga pesanan pelanggan luar kota naik dua kali lipat dalam dua bulan.',
    name: 'Nadia Kartika',
    role: 'Pemilik Tenun Nusantara di bidang fesyen lokal',
  },
  {
    quote:
      'Video pendek yang dibuat langsung mengikuti tren penonton tanpa terlihat berlebihan sehingga akun TikTok toko kami ramai pesan setiap hari.',
    name: 'Bima Mahendra',
    role: 'Pengelola Sinar Glow Skincare di bidang kecantikan',
  },
];

export default function TestimonialsSection() {
  return (
    <section
      aria-label="Cerita mitra UMKM HABER MEDIA"
      className="border-t border-white/[0.12] bg-gradient-to-br from-[#061024] via-[#0B1B3B] to-[#040914] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-center text-xs font-semibold tracking-wide text-white/70">
          Cerita nyata dari pemilik usaha lokal yang kami dampingi
        </p>

        <blockquote className="mx-auto mt-6 max-w-4xl text-center font-display text-2xl leading-[1.32] font-semibold tracking-[-0.025em] text-white sm:text-4xl">
          “Sebelumnya kami kewalahan mengatur tiga pekerja lepas berbeda untuk desain poster,
          video Reels, dan situs web usaha. Sejak bekerja sama dengan HABER MEDIA, seluruh
          materi kampanye tampil seragam dan pesanan daring kami meningkat sebesar{' '}
          <span className="font-mono tabular-nums text-white">165%</span> dalam tiga bulan.”
        </blockquote>

        <div className="mt-8 text-center">
          <p className="font-display text-base font-bold text-white">Raka Pratama</p>
          <p className="mt-1 text-sm text-white/70">
            Pendiri Nusa Specialty Coffee di bidang kuliner dan penyangraian kopi
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.16] pt-12 md:grid-cols-2 md:gap-12">
          {SUPPORTING_STORIES.map((story) => (
            <div key={story.name}>
              <p className="text-base leading-relaxed text-white/85">“{story.quote}”</p>
              <div className="mt-5">
                <p className="font-display text-sm font-bold text-white">{story.name}</p>
                <p className="mt-0.5 text-xs text-white/65">{story.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
