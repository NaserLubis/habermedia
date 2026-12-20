import { useState } from 'react';
import { Check, MessageCircle, Plus, Trash2, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SpotlightCard from './SpotlightCard';
import {
  PRICING_CATEGORIES,
  PRICING_PACKAGES,
  WHATSAPP_NUMBER,
  formatRupiah,
  type PricingCategory,
  type PricingPackage,
} from '../data/agencyData';

interface PricingSectionProps {
  onSelectPackages: (packages: PricingPackage[], totalAmount: number) => void;
}

export default function PricingSection({ onSelectPackages }: PricingSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PricingCategory>('web');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const visiblePackages = PRICING_PACKAGES.filter(
    (pkg) => pkg.category === activeCategory
  );
  const currentMeta = PRICING_CATEGORIES.find((c) => c.id === activeCategory)!;
  const selectedPackages = PRICING_PACKAGES.filter((pkg) =>
    selectedIds.includes(pkg.id)
  );
  const totalEstimate = selectedPackages.reduce(
    (sum, item) => sum + item.priceAmount,
    0
  );

  const togglePackage = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const removePackage = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const buildWhatsAppOrderUrl = () => {
    const lines = selectedPackages.map(
      (pkg, idx) =>
        `${idx + 1}. ${pkg.name} (${pkg.price} ${pkg.billingCycle})`
    );
    const message = [
      'Halo tim HABER MEDIA, saya ingin memesan layanan berikut sesuai kebutuhan usaha saya:',
      ...lines,
      '',
      `Perkiraan total awal: ${formatRupiah(totalEstimate)}`,
      'Mohon informasi jadwal pengerjaan dan langkah selanjutnya.',
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="harga"
      className="border-t border-white/[0.12] bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-white/70">
            Harga transparan dan terpisah sesuai kebutuhan usaha Anda
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Pilih Layanan Satuan atau Gabungkan Sesuai Anggaran
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
            Kami memisahkan daftar harga website, desain poster, dan produksi konten agar
            Anda bebas memesan satu layanan saja atau menggabungkan beberapa pilihan sekaligus.
          </p>
        </div>

        {/* Category Switcher */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Kategori Harga Layanan"
            className="inline-flex flex-wrap justify-center gap-1 rounded-lg border border-white/[0.16] bg-[#0C0C0E] p-1"
          >
            {PRICING_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const selectedCountInCat = selectedPackages.filter(
                (pkg) => pkg.category === category.id
              ).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{category.label}</span>
                  {selectedCountInCat > 0 && (
                    <span
                      className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded px-1.5 font-mono text-[11px] font-bold tabular-nums ${
                        isActive
                          ? 'bg-white text-[#1D4ED8]'
                          : 'bg-[#1D4ED8] text-white'
                      }`}
                    >
                      {selectedCountInCat}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Description */}
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {currentMeta.heading}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
            {currentMeta.subtitle}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {visiblePackages.map((pkg) => {
              const isSelected = selectedIds.includes(pkg.id);
              return (
                <SpotlightCard
                  key={pkg.id}
                  className={`flex flex-col justify-between border p-8 transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'frame-ticks border-[#2563EB] bg-[#0F172A]'
                      : pkg.highlighted
                      ? 'frame-ticks border-white/40 bg-[#141418]'
                      : 'border-white/[0.12] bg-[#0C0C0E] hover:border-white/30'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-xl font-bold tracking-tight text-white">
                        {pkg.name}
                      </h4>
                      {(pkg.highlighted || isSelected) && (
                        <span
                          className={`text-xs font-semibold whitespace-nowrap ${
                            isSelected ? 'text-[#93C5FD]' : 'text-white/80'
                          }`}
                        >
                          {isSelected
                            ? 'Dipilih'
                            : pkg.highlightLabel || 'Paling Diminati'}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 border-b border-white/[0.12] pb-6">
                      <p className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-white">
                        {pkg.price}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-white/65">
                        {pkg.billingCycle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-white/75">
                        {pkg.description}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-relaxed text-white/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-white"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-2.5 pt-4">
                    <button
                      type="button"
                      onClick={() => togglePackage(pkg.id)}
                      className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isSelected
                          ? 'border border-[#60A5FA]/60 bg-[#1D4ED8]/25 text-white hover:bg-[#1D4ED8]/40'
                          : pkg.highlighted
                          ? 'bg-[#1D4ED8] text-white hover:bg-[#2563EB]'
                          : 'border border-white/25 bg-white/[0.05] text-white hover:border-white hover:bg-white/[0.12]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Sudah Ditambahkan</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Tambahkan ke Pilihan</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectPackages([pkg], pkg.priceAmount)}
                      className="flex min-h-[40px] w-full items-center justify-center rounded-lg px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      {pkg.ctaLabel}
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Live Selection Summary Bar */}
        <AnimatePresence>
          {selectedPackages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="frame-ticks mt-10 border border-[#2563EB]/60 bg-[#0B1221] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#93C5FD]">
                      Ringkasan Pilihan Anda ({selectedPackages.length} layanan dipilih)
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedIds([])}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 transition-colors hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kosongkan pilihan</span>
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedPackages.map((item) => (
                      <div
                        key={item.id}
                        className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-black/60 px-3 py-2 text-xs text-white"
                      >
                        <span className="font-semibold">{item.name}</span>
                        <span className="font-mono text-white/75 tabular-nums">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => removePackage(item.id)}
                          aria-label={`Hapus ${item.name}`}
                          className="ml-1 text-white/60 transition-colors hover:text-white"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/[0.12] pt-5 lg:shrink-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div>
                    <p className="text-xs font-medium text-white/70">
                      Perkiraan total awal
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
                      {formatRupiah(totalEstimate)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectPackages(selectedPackages, totalEstimate)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563EB] sm:text-sm"
                    >
                      <span>Ajukan di Portal Klien</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white/[0.12] sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim ke WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Helper Note */}
        <p className="mt-8 text-center text-xs leading-relaxed text-white/65">
          Seluruh estimasi harga di atas belum termasuk saldo iklan berbayar apabila Anda
          mengaktifkan Meta Ads atau TikTok Ads. Anda bebas mengganti kombinasi layanan sebelum
          proses pengerjaan dimulai.
        </p>
      </div>
    </section>
  );
}
