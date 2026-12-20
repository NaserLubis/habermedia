import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Globe, Layers, Play, TrendingUp } from 'lucide-react';

type PillarId = 'web' | 'poster' | 'video' | 'iklan';

interface PillarTab {
  id: PillarId;
  label: string;
  title: string;
  summary: string;
  icon: typeof Globe;
}

const PILLAR_TABS: PillarTab[] = [
  {
    id: 'web',
    label: 'Situs Web',
    title: 'Halaman Usaha Cepat dan Siap Menerima Pesanan',
    summary:
      'Tampilan situs web otomatis menyesuaikan layar komputer maupun ponsel pembeli Anda.',
    icon: Globe,
  },
  {
    id: 'poster',
    label: 'Desain Poster',
    title: 'Identitas Visual Tajam dan Seragam di Setiap Kampanye',
    summary:
      'Susunan warna, tipografi, dan tata letak promosi langsung menarik perhatian calon pelanggan.',
    icon: Layers,
  },
  {
    id: 'video',
    label: 'Video Pendek',
    title: 'Alur Cerita Dinamis untuk Reels dan TikTok',
    summary:
      'Potongan adegan pembuka, teks penjelas, dan irama musik kami susun agar penonton betah menyimak.',
    icon: Play,
  },
  {
    id: 'iklan',
    label: 'Iklan Digital',
    title: 'Grafik Pertumbuhan yang Terukur Setiap Tiga Hari',
    summary:
      'Anda dapat memantau arah kampanye dan menyesuaikan fokus tujuan penjualan secara terbuka.',
    icon: TrendingUp,
  },
];

const AD_CURVES: Record<'penjualan' | 'kenal' | 'interaksi', { label: string; stat: string; detail: string; path: string; bars: number[] }> = {
  penjualan: {
    label: 'Penjualan',
    stat: '+165%',
    detail: 'Pesanan masuk melalui tombol WhatsApp usaha dalam 90 hari.',
    path: 'M 20 155 C 95 148, 130 122, 195 104 C 255 86, 295 56, 380 28',
    bars: [32, 46, 42, 61, 74, 88, 100],
  },
  kenal: {
    label: 'Kenal Merek',
    stat: '3,4x',
    detail: 'Jangkauan penonton lokal meningkat dibandingkan unggahan tanpa iklan.',
    path: 'M 20 150 C 90 128, 145 110, 210 82 C 275 56, 320 42, 380 24',
    bars: [28, 52, 58, 69, 80, 92, 98],
  },
  interaksi: {
    label: 'Interaksi',
    stat: '+128%',
    detail: 'Pesan komentar dan kunjungan profil bertumbuh secara konsisten.',
    path: 'M 20 152 C 85 138, 140 126, 200 94 C 265 62, 315 58, 380 34',
    bars: [35, 44, 56, 65, 72, 84, 94],
  },
};

export default function HeroInteractiveStage({
  onExploreService,
}: {
  onExploreService: (serviceTitle: string) => void;
}) {
  const [activeId, setActiveId] = useState<PillarId>('web');
  const [paused, setPaused] = useState(false);
  const [deviceView, setDeviceView] = useState<'komputer' | 'ponsel'>('komputer');
  const [adGoal, setAdGoal] = useState<'penjualan' | 'kenal' | 'interaksi'>('penjualan');

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = PILLAR_TABS.findIndex((t) => t.id === prev);
        return PILLAR_TABS[(idx + 1) % PILLAR_TABS.length].id;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentTab = PILLAR_TABS.find((t) => t.id === activeId) ?? PILLAR_TABS[0];

  const handleSelectForPortal = () => {
    const map: Record<PillarId, string> = {
      web: 'Pembuatan Situs Web dan Hosting',
      poster: 'Desain Poster dan Visual',
      video: 'Video Promosi Reels dan TikTok',
      iklan: 'Pengelolaan Media Sosial dan Iklan',
    };
    onExploreService(map[activeId]);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="frame-ticks mx-auto mt-14 max-w-5xl border border-white/[0.14] bg-[#0B0B0D]/95 p-4 text-left sm:p-6"
    >
      {/* Top Interactive Selector Rail */}
      <div
        role="tablist"
        aria-label="Pratinjau interaktif empat layanan HABER MEDIA"
        className="grid grid-cols-2 gap-2 border-b border-white/[0.1] pb-4 sm:grid-cols-4"
      >
        {PILLAR_TABS.map((tab) => {
          const isActive = tab.id === activeId;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveId(tab.id);
                setPaused(true);
              }}
              className={`relative overflow-hidden rounded-lg border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? 'border-white/35 bg-[#16161A]'
                  : 'border-white/[0.08] bg-transparent hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span className="font-display text-xs font-semibold text-white whitespace-nowrap sm:text-sm">
                  {tab.label}
                </span>
              </div>
              {isActive && !paused && (
                <motion.span
                  key={`${tab.id}-progress`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.2, ease: 'linear' }}
                  className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#1D4ED8]"
                />
              )}
              {isActive && paused && (
                <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#1D4ED8]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Kinetic Stage (No Photos, Pure Interactive UI Art) */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-5 lg:pl-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-medium text-white/70">{currentTab.label}</p>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                {currentTab.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                {currentTab.summary}
              </p>

              <button
                type="button"
                onClick={handleSelectForPortal}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Ajukan {currentTab.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-7">
          <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-xl border border-white/[0.12] bg-black p-5 sm:min-h-[320px] sm:p-6">
            {/* Subtle Ambient Radial Highlight inside stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#1D4ED8]/22 blur-3xl"
            />

            <AnimatePresence mode="wait">
              {activeId === 'web' && (
                <motion.div
                  key="stage-web"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">
                      Pratinjau Tampilan Responsif
                    </span>
                    <div className="inline-flex gap-1 rounded-lg border border-white/20 bg-[#141416] p-1">
                      {(['komputer', 'ponsel'] as const).map((view) => (
                        <button
                          key={view}
                          type="button"
                          onClick={() => setDeviceView(view)}
                          className={`rounded-md px-3 py-1 text-[11px] font-semibold transition-colors ${
                            deviceView === view
                              ? 'bg-[#1D4ED8] text-white'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {view === 'komputer' ? 'Komputer' : 'Ponsel'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-1 items-center justify-center py-2">
                    <motion.div
                      animate={{ width: deviceView === 'komputer' ? '100%' : '210px' }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden rounded-2xl border border-white/20 bg-[#111114] p-4"
                    >
                      <div className="flex items-center justify-between border-b border-white/[0.1] pb-2.5">
                        <span className="font-display text-xs font-bold text-white">
                          Toko Lokal
                        </span>
                        <div className="flex gap-1.5">
                          <span className="h-1.5 w-6 rounded-full bg-white/30" />
                          <span className="h-1.5 w-6 rounded-full bg-white/30" />
                        </div>
                      </div>

                      <div
                        className={`mt-4 grid gap-3 ${
                          deviceView === 'komputer' ? 'grid-cols-12' : 'grid-cols-1'
                        }`}
                      >
                        <div
                          className={
                            deviceView === 'komputer'
                              ? 'col-span-7 flex flex-col justify-center'
                              : 'text-center'
                          }
                        >
                          <p className="font-display text-sm font-bold text-white sm:text-base">
                            Pesan Lebih Cepat dari Satu Halaman
                          </p>
                          <motion.span
                            animate={{ opacity: [0.75, 1, 0.75] }}
                            transition={{ duration: 2.2, repeat: Infinity }}
                            className={`mt-3 inline-flex w-fit items-center rounded-lg bg-[#1D4ED8] px-3.5 py-1.5 text-[11px] font-semibold text-white ${
                              deviceView === 'ponsel' ? 'mx-auto' : ''
                            }`}
                          >
                            Pesan via WhatsApp
                          </motion.span>
                        </div>

                        <div
                          className={`grid gap-2 ${
                            deviceView === 'komputer'
                              ? 'col-span-5 grid-cols-1'
                              : 'grid-cols-2'
                          }`}
                        >
                          <div className="h-12 rounded-xl border border-white/[0.12] bg-white/[0.06]" />
                          <div className="h-12 rounded-xl border border-white/[0.12] bg-white/[0.03]" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {activeId === 'poster' && (
                <motion.div
                  key="stage-poster"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full items-center justify-center py-4"
                >
                  <div className="relative h-56 w-full max-w-md">
                    {/* Back Alignment Layer */}
                    <motion.div
                      animate={{ x: [-8, 0, -8], y: [-6, -2, -6] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-x-10 top-0 bottom-8 rounded-2xl border border-white/15 bg-[#121215]"
                    />
                    {/* Mid Typography Layer */}
                    <motion.div
                      animate={{ x: [8, 2, 8], y: [4, 0, 4] }}
                      transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-x-6 top-4 bottom-4 flex flex-col justify-between rounded-2xl border border-white/30 bg-[#18181D] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-medium text-white">
                          Seri Kampanye
                        </span>
                        <span className="h-2.5 w-2.5 rounded-full bg-[#1D4ED8]" />
                      </div>
                      <div>
                        <p className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
                          Tampil Rapi dan Berkesan
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <span className="h-[2px] w-12 bg-white" />
                          <span className="text-xs font-medium text-white">
                            Identitas merek seragam
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="h-full w-1/2 rounded-full bg-white/75"
                        />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {activeId === 'video' && (
                <motion.div
                  key="stage-video"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col justify-between gap-5"
                >
                  <div className="grid grid-cols-3 gap-3">
                    {['Pembuka 3 Detik', 'Isi Produk', 'Ajakan Beli'].map((scene, idx) => (
                      <motion.div
                        key={scene}
                        animate={{
                          borderColor: [
                            'rgba(255,255,255,0.12)',
                            'rgba(29,78,216,0.95)',
                            'rgba(255,255,255,0.12)',
                          ],
                        }}
                        transition={{
                          duration: 3.6,
                          repeat: Infinity,
                          delay: idx * 1.2,
                        }}
                        className="flex aspect-[4/5] flex-col justify-between rounded-2xl border bg-[#121215] p-3"
                      >
                        <span className="font-mono text-[10px] font-semibold text-white">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-xs font-bold text-white">
                          {scene}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated Audio & Playhead Timeline */}
                  <div className="rounded-xl border border-white/[0.12] bg-[#121215] p-3">
                    <div className="flex h-7 items-center justify-between gap-1">
                      {Array.from({ length: 28 }).map((_, i) => (
                        <motion.span
                          key={i}
                          animate={{
                            height: [
                              `${25 + ((i * 19) % 45)}%`,
                              `${45 + ((i * 29) % 50)}%`,
                              `${25 + ((i * 19) % 45)}%`,
                            ],
                          }}
                          transition={{
                            duration: 1.4 + (i % 5) * 0.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="w-1 rounded-full bg-white/80"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeId === 'iklan' && (
                <motion.div
                  key="stage-iklan"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col justify-between gap-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex gap-1 rounded-lg border border-white/20 bg-[#141416] p-1">
                      {(['penjualan', 'kenal', 'interaksi'] as const).map((goalKey) => (
                        <button
                          key={goalKey}
                          type="button"
                          onClick={() => setAdGoal(goalKey)}
                          className={`rounded-md px-3 py-1 text-[11px] font-semibold transition-colors ${
                            adGoal === goalKey
                              ? 'bg-[#1D4ED8] text-white'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {AD_CURVES[goalKey].label}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-2xl font-bold tabular-nums text-white">
                      {AD_CURVES[adGoal].stat}
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 400 170"
                    className="h-36 w-full overflow-visible"
                    aria-hidden="true"
                  >
                    {[35, 80, 125, 160].map((y) => (
                      <line
                        key={y}
                        x1="16"
                        y1={y}
                        x2="384"
                        y2={y}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                      />
                    ))}
                    {AD_CURVES[adGoal].bars.map((pct, i) => {
                      const barH = pct * 1.1;
                      return (
                        <motion.rect
                          key={`${adGoal}-${i}`}
                          x={34 + i * 51}
                          width="22"
                          rx="6"
                          initial={{ y: 160, height: 0 }}
                          animate={{ y: 160 - barH, height: barH }}
                          transition={{
                            duration: 0.45,
                            delay: i * 0.04,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          fill={i >= 5 ? '#1D4ED8' : 'rgba(255,255,255,0.22)'}
                        />
                      );
                    })}
                    <motion.path
                      key={`${adGoal}-line`}
                      d={AD_CURVES[adGoal].path}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>

                  <p className="text-xs font-medium text-white">
                    {AD_CURVES[adGoal].detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
