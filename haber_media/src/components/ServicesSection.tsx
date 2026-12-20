import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import {
  SERVICE_PILLARS,
  STUDIO_DESK_IMAGE,
  STUDIO_PRODUCTION_IMAGE,
  type ServiceCategory,
} from '../data/agencyData';

interface ServicesSectionProps {
  onSelectServiceForPortal: (serviceTitle: string) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Layanan' },
  { id: 'web', label: 'Situs Web' },
  { id: 'kreatif', label: 'Desain Visual' },
  { id: 'video-iklan', label: 'Video dan Iklan' },
];

export default function ServicesSection({ onSelectServiceForPortal }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('semua');
  const [studioImgError, setStudioImgError] = useState(false);
  const [deskImgError, setDeskImgError] = useState(false);

  const visibleServices =
    activeFilter === 'semua'
      ? SERVICE_PILLARS
      : SERVICE_PILLARS.filter((service) => service.category === activeFilter);

  return (
    <section id="layanan" className="border-t border-white/[0.12] bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/70">
              Empat pilar layanan dalam satu tim terpadu
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Satu Mitra Strategis untuk Seluruh Promosi Digital Usaha Anda
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Anda tidak perlu lagi mengatur desainer lepas, editor video, pengembang situs web,
              dan pengelola iklan secara terpisah. Tim kami bekerja selaras dalam satu koordinasi
              agar setiap promosi menghasilkan dampak nyata.
            </p>
          </div>

          {/* Interactive Editorial Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-white/[0.16] bg-[#141418] p-1 lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Numbered Service Rows */}
        <div className="mt-14 divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group grid grid-cols-1 gap-6 py-9 transition-colors duration-150 hover:bg-[#0C0C0E] lg:grid-cols-12 lg:items-start lg:px-5"
            >
              <div className="flex items-baseline gap-4 lg:col-span-5">
                <span className="font-mono text-sm font-semibold tabular-nums text-white/75">
                  {service.number}
                </span>
                <div>
                  <p className="text-xs font-medium text-white/65">{service.categoryLabel}</p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-white/75">
                    {service.turnaround}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                  {service.summary}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center lg:col-span-2 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectServiceForPortal(service.title)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Ajukan Layanan</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Studio Showcase Pair */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SpotlightCard className="frame-ticks border border-white/[0.12] bg-[#0C0C0E] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/30">
            <div className="p-7 sm:p-9">
              <p className="text-xs font-medium text-white/65">
                Produksi dan penyuntingan presisi tinggi
              </p>
              <h3 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Konten Visual Tajam untuk Setiap Kanal Promosi
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Tim kami mengolah foto produk, video pendek Reels dan TikTok, serta halaman
                situs web dengan standar tampilan yang konsisten.
              </p>
            </div>
            {deskImgError ? (
              <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#141418] p-8 text-center">
                <p className="font-display text-lg font-bold text-white">
                  Ruang Penyuntingan HABER MEDIA
                </p>
              </div>
            ) : (
              <img
                src={STUDIO_DESK_IMAGE.src}
                alt={STUDIO_DESK_IMAGE.alt}
                referrerPolicy="no-referrer"
                onError={() => setDeskImgError(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            )}
          </SpotlightCard>

          <SpotlightCard className="frame-ticks border border-white/[0.12] bg-[#0C0C0E] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/30">
            <div className="p-7 sm:p-9">
              <p className="text-xs font-medium text-white/65">
                Satu evaluasi rutin setiap tiga hari kerja
              </p>
              <h3 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Tim Menyatukan Kreativitas dan Data Penjualan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Draf desain pertama selesai dalam 48 jam kerja dan Anda memegang hak penuh atas
                seluruh aset desain, domain resmi, serta akun iklan.
              </p>
            </div>
            {studioImgError ? (
              <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#141418] p-8 text-center">
                <p className="font-display text-lg font-bold text-white">
                  Studio Produksi Kreatif HABER MEDIA
                </p>
              </div>
            ) : (
              <img
                src={STUDIO_PRODUCTION_IMAGE.src}
                alt={STUDIO_PRODUCTION_IMAGE.alt}
                referrerPolicy="no-referrer"
                onError={() => setStudioImgError(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
