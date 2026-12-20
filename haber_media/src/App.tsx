/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { type MouseEvent, useState } from 'react';
import { ArrowRight, ChevronRight, Maximize2, X } from 'lucide-react';
import { MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroInteractiveStage from './components/HeroInteractiveStage';
import SpotlightCard from './components/SpotlightCard';
import ScrollProgressBar from './components/ScrollProgressBar';
import VelocityMarquee from './components/VelocityMarquee';
import ServicesSection from './components/ServicesSection';
import WorkflowSection from './components/WorkflowSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import ClientPortalWorkspace, {
  type CampaignDraft,
  type PortalStep,
} from './components/ClientPortalWorkspace';
import FaqSection from './components/FaqSection';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import {
  HERO_METRICS,
  INITIAL_PORTAL_DELIVERABLES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  formatRupiah,
  type PortalDeliverable,
  type PricingPackage,
} from './data/agencyData';

const HEADLINE_WORDS = ['Usaha', 'Lokal', 'Tumbuh', 'Lebih', 'Besar', 'di', 'Era', 'Digital'];

export default function App() {
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [portalStep, setPortalStep] = useState<PortalStep>(1);
  const [deliverables, setDeliverables] = useState<PortalDeliverable[]>(
    INITIAL_PORTAL_DELIVERABLES
  );
  const [campaignDraft, setCampaignDraft] = useState<CampaignDraft>({
    businessName: '',
    whatsapp: '',
    businessType: 'Kuliner',
    goal: 'Penjualan',
    services: ['Desain Poster dan Visual', 'Video Promosi Reels dan TikTok'],
    budget: 'Rp 2.500.000 setiap bulan',
    paymentMethod: 'QRIS',
  });

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--hero-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--hero-y', `${e.clientY - rect.top}px`);
  };

  const scrollToPortalSection = () => {
    const el = document.getElementById('portal-klien');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForPortal = (serviceTitle: string) => {
    const normalized = serviceTitle.includes('Desain Poster')
      ? 'Desain Poster dan Visual'
      : serviceTitle.includes('Pengelolaan Media Sosial')
      ? 'Pengelolaan Media Sosial dan Iklan'
      : serviceTitle;
    setCampaignDraft((prev) => ({
      ...prev,
      services: prev.services.includes(normalized)
        ? prev.services
        : [...prev.services, normalized],
    }));
    setPortalStep(1);
    scrollToPortalSection();
  };

  const handleSelectPackages = (
    packages: PricingPackage[],
    totalAmount: number
  ) => {
    const mergedServices = Array.from(
      new Set(packages.flatMap((pkg) => pkg.defaultServices))
    );
    const budgetText =
      packages.length === 1
        ? packages[0].defaultBudget
        : `${formatRupiah(totalAmount)} (${packages.length} layanan pilihan)`;
    setCampaignDraft((prev) => ({
      ...prev,
      services: mergedServices,
      budget: budgetText,
      selectedPackages: packages.map((pkg) => `${pkg.name} ${pkg.price}`),
    }));
    setPortalStep(1);
    scrollToPortalSection();
  };

  const handleApproveDeliverable = (id: string) => {
    const timestamp = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    setDeliverables((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: 'selesai', approvedAt: `${timestamp} WIB` }
          : item
      )
    );
  };

  const handleApproveAllPending = () => {
    const timestamp = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    setDeliverables((prev) =>
      prev.map((item) =>
        item.status === 'menunggu-persetujuan'
          ? { ...item, status: 'selesai', approvedAt: `${timestamp} WIB` }
          : item
      )
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-white">
        <ScrollProgressBar />

        <Navbar onOpenPortalModal={() => setPortalModalOpen(true)} />

        <main id="beranda">
          {/* Photo-Free Apple Keynote Hero with Mouse-Reactive Studio Grid & Interactive Stage */}
          <section
            onMouseMove={handleHeroMouseMove}
            className="relative overflow-hidden bg-black pt-16 pb-16 lg:pt-24 lg:pb-20"
          >
            {/* Subtle Pointer-Follow Studio Spotlight & Architectural Grid */}
            <div
              aria-hidden="true"
              className="hero-spotlight-glow pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="hero-spotlight-grid pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center gap-2.5 text-sm font-medium tracking-tight text-white/75 sm:text-base"
              >
                <img
                  src="/assets/haber-media-mark-light.png"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 object-contain"
                />
                <span>HABER MEDIA untuk UMKM Indonesia</span>
              </motion.p>

              <h1 className="mx-auto mt-4 max-w-4xl text-[clamp(2.5rem,5.6vw,4.75rem)] leading-[1.06] font-extrabold tracking-[-0.04em] text-white">
                {HEADLINE_WORDS.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.05 + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mr-[0.24em] inline-block last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-xl"
              >
                Tim kami mengelola situs web, desain promosi, video pendek, dan iklan digital
                dalam satu kesatuan agar Anda bebas fokus mengembangkan produk unggulan.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center justify-center gap-4"
              >
                <a
                  href="#harga"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-7 py-3 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] hover:bg-[#2563EB] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Lihat Paket Harga</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={scrollToPortalSection}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-lg border border-white/35 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Coba Simulasi Portal Klien</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>

              {/* Interactive Kinetic Preview Stage (Replaces Hero Photo) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              >
                <HeroInteractiveStage onExploreService={handleSelectServiceForPortal} />
              </motion.div>

              {/* Full-width 4-Column Spotlight KPI Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 text-left lg:mt-12 lg:grid-cols-4">
                {HERO_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <SpotlightCard className="h-full border border-white/[0.12] bg-[#0C0C0E] p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/30 sm:p-7">
                      <div>
                        <p className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                          {metric.value}
                        </p>
                        <p className="mt-2 font-display text-sm font-bold text-white">
                          {metric.label}
                        </p>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-white/70">
                        {metric.detail}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <VelocityMarquee />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <ServicesSection onSelectServiceForPortal={handleSelectServiceForPortal} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <WorkflowSection />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <PricingSection onSelectPackages={handleSelectPackages} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <TestimonialsSection />
          </motion.div>

          {/* Interactive Client Portal Preview Section */}
          <motion.section
            id="portal-klien"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/[0.12] bg-black py-24 lg:py-32"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-white/70">
                    Alur kerja terbuka dari pengajuan sampai persetujuan
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                    Portal Klien HABER MEDIA
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
                    Anda dapat mencoba alur kerja mitra kami melalui tiga langkah mudah. Anda
                    mengajukan kampanye, memeriksa dan menyetujui konten, lalu memberikan
                    evaluasi setiap bulan.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPortalModalOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-white/30 px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/10 lg:self-auto"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buka Tampilan Modal</span>
                </button>
              </div>

              <ClientPortalWorkspace
                activeStep={portalStep}
                onStepChange={setPortalStep}
                draft={campaignDraft}
                onDraftChange={setCampaignDraft}
                deliverables={deliverables}
                onApproveDeliverable={handleApproveDeliverable}
                onApproveAllPending={handleApproveAllPending}
              />
            </div>
          </motion.section>

          <FaqSection />

          {/* Signature Closing Action Section */}
          <section className="border-t border-white/[0.12] bg-black py-20 lg:py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="frame-ticks border border-white/[0.14] bg-[#0C0C0E] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-white/70">
                    Siap memulai langkah digital pertama bulan ini
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                    Diskusikan Target Penjualan Usaha Anda Bersama Tim Kami
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    Anda tidak perlu terikat kontrak tahunan. Ceritakan kebutuhan promosi
                    produk Anda dan kami siapkan rencana kerja yang jelas.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-0 lg:shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPortalStep(1);
                      setPortalModalOpen(true);
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563EB]"
                  >
                    <span>Ajukan Kampanye Sekarang</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      'Halo tim HABER MEDIA, saya ingin berkonsultasi mengenai promosi digital untuk usaha saya.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white/10"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Minimal Apple-Style Footer */}
        <footer className="border-t border-white/[0.12] bg-[#0D0D0F] py-14">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
            <div>
              <a
                href="#beranda"
                aria-label="HABER MEDIA Beranda"
                className="inline-flex items-center transition-opacity duration-150 hover:opacity-90"
              >
                <img
                  src="/assets/haber-media-logo-light.png"
                  alt="HABER MEDIA"
                  className="h-9 w-auto object-contain"
                />
              </a>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-white/70">
                Studio agensi digital ini beroperasi di Jakarta Selatan, Indonesia. Tim kami
                membantu pelaku usaha lokal bertumbuh melalui situs web, desain visual, video
                pendek, dan iklan yang terukur.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-white/80">
              <a href="#layanan" className="transition-colors hover:text-white">
                Layanan
              </a>
              <a href="#harga" className="transition-colors hover:text-white">
                Paket Harga
              </a>
              <a href="#portal-klien" className="transition-colors hover:text-white">
                Portal Klien
              </a>
              <a href="#faq" className="transition-colors hover:text-white">
                FAQ
              </a>
            </div>
          </div>

          <div className="mx-auto mt-8 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/[0.12] px-6 pt-6 text-xs text-white/65 sm:flex-row">
            <p>Hak cipta {new Date().getFullYear()} HABER MEDIA dilindungi undang-undang.</p>
            <p>
              Hubungi kami melalui WhatsApp{' '}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {WHATSAPP_DISPLAY}
              </a>{' '}
              atau halo@habermedia.id pada hari Senin sampai Sabtu, pukul 09.00 hingga 18.00 WIB.
            </p>
          </div>
        </footer>

        <WhatsAppFloatingButton />

        {/* Full Interactive Client Portal Modal */}
        {portalModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Modal Portal Klien HABER MEDIA"
            onClick={() => setPortalModalOpen(false)}
          >
            <div
              data-native-scroll="true"
              className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-white/20 bg-black p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-base font-bold text-white">
                  Pratinjau Penuh Portal Klien HABER MEDIA
                </span>
                <button
                  type="button"
                  onClick={() => setPortalModalOpen(false)}
                  aria-label="Tutup modal portal klien"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ClientPortalWorkspace
                activeStep={portalStep}
                onStepChange={setPortalStep}
                draft={campaignDraft}
                onDraftChange={setCampaignDraft}
                deliverables={deliverables}
                onApproveDeliverable={handleApproveDeliverable}
                onApproveAllPending={handleApproveAllPending}
              />
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
