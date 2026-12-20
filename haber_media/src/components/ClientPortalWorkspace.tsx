import { useState, type FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  MessageCircle,
  RefreshCw,
  Star,
} from 'lucide-react';
import { WHATSAPP_NUMBER, type PortalDeliverable } from '../data/agencyData';

export type PortalStep = 1 | 2 | 3;

export interface CampaignDraft {
  businessName: string;
  whatsapp: string;
  businessType: 'Kuliner' | 'Fesyen' | 'Kecantikan' | 'Lainnya';
  goal: 'Kenal Merek' | 'Penjualan' | 'Interaksi';
  services: string[];
  budget: string;
  selectedPackages?: string[];
  paymentMethod: 'Transfer' | 'QRIS';
}

interface ClientPortalWorkspaceProps {
  activeStep: PortalStep;
  onStepChange: (step: PortalStep) => void;
  draft: CampaignDraft;
  onDraftChange: (next: CampaignDraft) => void;
  deliverables: PortalDeliverable[];
  onApproveDeliverable: (id: string) => void;
  onApproveAllPending: () => void;
}

const BUSINESS_TYPES: CampaignDraft['businessType'][] = [
  'Kuliner',
  'Fesyen',
  'Kecantikan',
  'Lainnya',
];

const CAMPAIGN_GOALS: CampaignDraft['goal'][] = [
  'Kenal Merek',
  'Penjualan',
  'Interaksi',
];

const SERVICE_CHOICES = [
  'Pembuatan Situs Web dan Hosting',
  'Desain Poster dan Visual',
  'Video Promosi Reels dan TikTok',
  'Pengelolaan Media Sosial dan Iklan',
];

const BUDGET_CHOICES = [
  'Rp 1.200.000 hingga Rp 2.500.000',
  'Rp 1.500.000 setiap bulan',
  'Rp 2.500.000 setiap bulan',
  'Di atas Rp 5.000.000 setiap bulan',
];

export default function ClientPortalWorkspace({
  activeStep,
  onStepChange,
  draft,
  onDraftChange,
  deliverables,
  onApproveDeliverable,
  onApproveAllPending,
}: ClientPortalWorkspaceProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedCampaign, setSubmittedCampaign] = useState<{
    refCode: string;
    businessName: string;
    paymentMethod: 'Transfer' | 'QRIS';
    budget: string;
  } | null>(null);

  const [inspectedAssetId, setInspectedAssetId] = useState<string | null>(
    deliverables[0]?.id ?? null
  );

  // Step 3 state
  const [rating, setRating] = useState<number>(5);
  const [testimonialText, setTestimonialText] = useState<string>(
    'Konsultan merespons pesan saya dengan sangat cepat. Setiap tiga hari kerja, tim mengirimkan ringkasan iklan yang mudah dipahami oleh pemilik usaha.'
  );
  const [evaluationSaved, setEvaluationSaved] = useState(false);
  const [replanOpen, setReplanOpen] = useState(false);
  const [replanFocus, setReplanFocus] = useState('Penyesuaian Target Audiens');
  const [replanNotes, setReplanNotes] = useState('');
  const [replanSubmitted, setReplanSubmitted] = useState(false);

  const toggleService = (service: string) => {
    const exists = draft.services.includes(service);
    const nextServices = exists
      ? draft.services.filter((s) => s !== service)
      : [...draft.services, service];
    onDraftChange({ ...draft, services: nextServices });
  };

  const handleSubmitCampaign = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.businessName.trim()) {
      setFormError('Silakan masukkan nama usaha atau merek Anda terlebih dahulu.');
      return;
    }
    const digitsOnly = draft.whatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setFormError('Silakan masukkan nomor WhatsApp aktif minimal 9 angka.');
      return;
    }
    if (draft.services.length === 0) {
      setFormError('Silakan pilih minimal satu layanan untuk diajukan.');
      return;
    }
    setFormError(null);
    const refNumber = `HM${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedCampaign({
      refCode: refNumber,
      businessName: draft.businessName.trim(),
      paymentMethod: draft.paymentMethod,
      budget: draft.budget,
    });
  };

  const pendingCount = deliverables.filter(
    (d) => d.status === 'menunggu-persetujuan'
  ).length;
  const inspectedAsset = deliverables.find((d) => d.id === inspectedAssetId) ?? null;

  return (
    <div className="frame-ticks border border-white/[0.14] bg-[#0C0C0E]">
      {/* Portal Step Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.12] p-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-xs font-medium text-white/70">
            Simulasi Interaktif Portal Klien HABER MEDIA
          </p>
          <p className="mt-1 text-sm text-white/75">
            Usaha aktif:{' '}
            <span className="font-semibold text-white">
              {submittedCampaign?.businessName || draft.businessName || 'Kopi Senja Nusantara'}
            </span>{' '}
            di bidang {draft.businessType} dengan tujuan {draft.goal}.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Langkah Portal Klien"
          className="inline-flex flex-wrap gap-1 rounded-lg border border-white/[0.14] bg-black p-1"
        >
          {[
            { step: 1 as PortalStep, label: '1. Pengajuan Kampanye' },
            { step: 2 as PortalStep, label: '2. Pantau Progres' },
            { step: 3 as PortalStep, label: '3. Evaluasi dan Testimoni' },
          ].map((item) => {
            const isActive = activeStep === item.step;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onStepChange(item.step)}
                className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 1: Pengajuan Kampanye */}
      {activeStep === 1 && (
        <div className="p-6 sm:p-8">
          {submittedCampaign ? (
            <div className="rounded-2xl border border-white/25 bg-[#161618] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <CheckCircle2 className="h-4 w-4 text-white" aria-hidden="true" />
                    <span>
                      Pengajuan Anda telah tercatat dengan kode {submittedCampaign.refCode}.
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Rencana Kampanye {submittedCampaign.businessName} Siap Kami Proses
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white">
                    Konsultan kami sudah menerima tujuan{' '}
                    <strong className="text-white">{draft.goal}</strong> untuk bidang{' '}
                    <strong className="text-white">{draft.businessType}</strong>. Anda dapat
                    meninjau kalender konten serta berkas desain pada langkah kedua.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.14] bg-black p-5 lg:min-w-[290px]">
                  <p className="text-xs font-medium text-white">
                    Petunjuk pembayaran melalui {submittedCampaign.paymentMethod}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                    {submittedCampaign.budget}
                  </p>
                  {submittedCampaign.paymentMethod === 'Transfer' ? (
                    <div className="mt-3 border-t border-white/[0.12] pt-3 text-xs text-white">
                      <p>Rekening Virtual BCA atas nama PT Haber Media Kreatif</p>
                      <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-white">
                        8801 0812 9400 7721
                      </p>
                    </div>
                  ) : (
                    <div className="mt-3 border-t border-white/[0.12] pt-3 text-xs text-white">
                      <p>Nama penerima QRIS: HABER MEDIA STUDIO JAKARTA</p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-white">
                        Kode NMID ID1026008941220 siap dipindai
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.12] pt-6">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Halo tim HABER MEDIA, saya mengajukan kampanye dengan kode ${submittedCampaign.refCode}.\nNama usaha: ${submittedCampaign.businessName}\nNomor WhatsApp: ${draft.whatsapp}\nBidang usaha: ${draft.businessType}\nTujuan utama: ${draft.goal}\nLayanan pilihan: ${draft.services.join(', ')}${
                      draft.selectedPackages && draft.selectedPackages.length > 0
                        ? `\nRincian paket: ${draft.selectedPackages.join(', ')}`
                        : ''
                    }\nPerkiraan anggaran: ${submittedCampaign.budget}\nMetode pembayaran: ${submittedCampaign.paymentMethod}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Kirim Ringkasan ke WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onStepChange(2)}
                  className="min-h-[44px] rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Lanjut ke Pantau Progres
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedCampaign(null)}
                  className="min-h-[44px] rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Ubah Pengajuan Kampanye
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitCampaign} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="portal-business-name"
                      className="block text-xs font-semibold text-white"
                    >
                      Nama Usaha atau Merek
                    </label>
                    <input
                      id="portal-business-name"
                      type="text"
                      value={draft.businessName}
                      onChange={(e) =>
                        onDraftChange({ ...draft, businessName: e.target.value })
                      }
                      placeholder="Contoh: Kopi Senja Nusantara"
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-white/20 bg-black px-3.5 text-sm text-white placeholder:text-white/55 focus:border-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="portal-whatsapp"
                      className="block text-xs font-semibold text-white"
                    >
                      Nomor WhatsApp Aktif
                    </label>
                    <input
                      id="portal-whatsapp"
                      type="tel"
                      value={draft.whatsapp}
                      onChange={(e) =>
                        onDraftChange({ ...draft, whatsapp: e.target.value })
                      }
                      placeholder="081234567890"
                      className="mt-2 min-h-[44px] w-full rounded-lg border border-white/20 bg-black px-3.5 font-mono text-sm tabular-nums text-white placeholder:text-white/55 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Jenis Usaha */}
                <div>
                  <span className="block text-xs font-semibold text-white">
                    Bidang Usaha
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {BUSINESS_TYPES.map((type) => {
                      const active = draft.businessType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => onDraftChange({ ...draft, businessType: type })}
                          className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                              : 'border-white/20 bg-black text-white hover:bg-white/10'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Target Utama */}
                <div>
                  <span className="block text-xs font-semibold text-white">
                    Tujuan Utama Kampanye
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {CAMPAIGN_GOALS.map((goal) => {
                      const active = draft.goal === goal;
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => onDraftChange({ ...draft, goal })}
                          className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                              : 'border-white/20 bg-black text-white hover:bg-white/10'
                          }`}
                        >
                          {goal}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pilihan Layanan */}
                <div>
                  <span className="block text-xs font-semibold text-white">
                    Pilihan Layanan yang Anda Butuhkan
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SERVICE_CHOICES.map((service) => {
                      const checked = draft.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={checked}
                          className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium text-white transition-colors ${
                            checked
                              ? 'border-[#1D4ED8] bg-[#1D4ED8]/25'
                              : 'border-white/20 bg-black hover:bg-white/10'
                          }`}
                        >
                          <span>{service}</span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                : 'border-white/40'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Estimasi Anggaran & Metode Bayar */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#161618] p-6 lg:col-span-5">
                <div className="space-y-6">
                  <div>
                    <span className="block text-xs font-semibold text-white">
                      Perkiraan Anggaran Usaha
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2">
                      {(BUDGET_CHOICES.includes(draft.budget)
                        ? BUDGET_CHOICES
                        : [draft.budget, ...BUDGET_CHOICES]
                      ).map((budget) => {
                        const active = draft.budget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => onDraftChange({ ...draft, budget })}
                            className={`flex min-h-[42px] items-center justify-between rounded-lg border px-3.5 py-2 font-mono text-xs font-medium tabular-nums text-white transition-colors ${
                              active
                                ? 'border-[#1D4ED8] bg-[#1D4ED8]'
                                : 'border-white/20 bg-black hover:bg-white/10'
                            }`}
                          >
                            <span>{budget}</span>
                            {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                    {draft.selectedPackages && draft.selectedPackages.length > 0 && (
                      <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                        Pilihan Anda: {draft.selectedPackages.join(', ')}.
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-white">
                      Metode Pembayaran Pilihan
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      {(['Transfer', 'QRIS'] as const).map((method) => {
                        const active = draft.paymentMethod === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() =>
                              onDraftChange({ ...draft, paymentMethod: method })
                            }
                            className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold text-white transition-colors ${
                              active
                                ? 'border-[#1D4ED8] bg-[#1D4ED8]'
                                : 'border-white/20 bg-black hover:bg-white/10'
                            }`}
                          >
                            {method === 'Transfer' ? 'Transfer Bank' : 'QRIS Instan'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-white/40 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white"
                    >
                      {formError}
                    </p>
                  )}
                </div>

                <div className="mt-6 border-t border-white/[0.12] pt-5">
                  <button
                    type="submit"
                    className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Kirim Pengajuan Kampanye
                  </button>
                  <p className="mt-2.5 text-center text-xs text-white">
                    Formulir ini hanya simulasi sehingga tidak menarik biaya apa pun.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Step 2: Pantau Progres */}
      {activeStep === 2 && (
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Kalender Konten dan Persetujuan Aset Minggu Ini
              </h3>
              <p className="mt-1 text-sm text-white">
                Sebanyak{' '}
                <span className="font-mono tabular-nums text-white">{pendingCount}</span>{' '}
                materi menunggu persetujuan Anda untuk layanan{' '}
                {draft.services.join(', ') || 'terpadu'}.
              </p>
            </div>

            {pendingCount > 0 && (
              <button
                type="button"
                onClick={onApproveAllPending}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Setujui Seluruh Konten ({pendingCount})</span>
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="divide-y divide-white/[0.12] rounded-2xl border border-white/[0.12] bg-[#161618] lg:col-span-7">
              {deliverables.map((item) => {
                const isInspected = inspectedAssetId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`p-5 transition-colors ${
                      isInspected ? 'bg-black/60' : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-white">
                        <Calendar className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                        <span>
                          {item.day} di {item.channel}
                        </span>
                      </span>

                      {item.status === 'selesai' && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                          <CheckCircle2 className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          <span>
                            {item.approvedAt
                              ? `Disetujui pukul ${item.approvedAt}`
                              : 'Selesai dan tayang'}
                          </span>
                        </span>
                      )}
                      {item.status === 'menunggu-persetujuan' && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                          <Clock className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          <span>Menunggu persetujuan Anda</span>
                        </span>
                      )}
                      {item.status === 'dijadwalkan' && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-white">
                          <FileText className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          <span>Sedang dijadwalkan tim</span>
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 font-display text-base font-bold text-white">
                      {item.title}
                    </h4>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setInspectedAssetId(item.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/30 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tinjau {item.assetType}</span>
                      </button>

                      {item.status === 'menunggu-persetujuan' && (
                        <button
                          type="button"
                          onClick={() => onApproveDeliverable(item.id)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Konfirmasi Persetujuan Konten</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pratinjau Aset Terpilih */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#161618] p-6 lg:col-span-5">
              {inspectedAsset ? (
                <div>
                  <p className="text-xs font-semibold text-white">
                    Pratinjau {inspectedAsset.assetType}
                  </p>
                  <h4 className="mt-2 font-display text-lg font-bold text-white">
                    {inspectedAsset.title}
                  </h4>
                  <p className="mt-2 font-mono text-xs tabular-nums text-white">
                    {inspectedAsset.assetRef}
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/[0.12] bg-black p-5">
                    <p className="text-xs font-semibold text-white">
                      Catatan Pengarah Kreatif
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white">
                      {inspectedAsset.previewNote}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2 text-xs text-white">
                    <p>Materi ini akan tayang pada {inspectedAsset.channel}.</p>
                    <p>Jadwal penayangan ditetapkan pada {inspectedAsset.day}.</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-white">
                  Silakan pilih salah satu materi di sebelah kiri untuk melihat rincian berkas.
                </p>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.12] pt-5">
                <button
                  type="button"
                  onClick={() => onStepChange(1)}
                  className="text-xs font-medium text-white transition-opacity hover:opacity-75"
                >
                  Kembali ke Pengajuan
                </button>
                <button
                  type="button"
                  onClick={() => onStepChange(3)}
                  className="min-h-[40px] rounded-lg border border-white/30 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Lanjut ke Evaluasi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Evaluasi dan Testimoni */}
      {activeStep === 3 && (
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.12] bg-[#161618] p-6 lg:col-span-7">
            <p className="text-xs font-semibold text-white">
              Evaluasi layanan setiap akhir bulan
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Berikan Penilaian untuk Konsultan Pendamping Anda
            </h3>
            <p className="mt-2 text-sm text-white">
              Saat ini Anda didampingi oleh{' '}
              <strong className="text-white">Aria Kusuma</strong> sebagai Konsultan Strategi
              Pertumbuhan UMKM.
            </p>

            {/* Interactive Star Rating */}
            <div className="mt-5">
              <span className="block text-xs font-semibold text-white">
                Tingkat kepuasan Anda ({rating} dari 5 bintang)
              </span>
              <div className="mt-2 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const filled = starValue <= rating;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => {
                        setRating(starValue);
                        setEvaluationSaved(false);
                      }}
                      aria-label={`Berikan nilai ${starValue} bintang`}
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/20 bg-black transition-colors hover:border-white"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          filled ? 'fill-white text-white' : 'text-white/35'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="portal-review-text"
                className="block text-xs font-semibold text-white"
              >
                Tulis Ulasan atau Masukan Anda untuk Tim
              </label>
              <textarea
                id="portal-review-text"
                rows={3}
                value={testimonialText}
                onChange={(e) => {
                  setTestimonialText(e.target.value);
                  setEvaluationSaved(false);
                }}
                className="mt-2 w-full rounded-lg border border-white/20 bg-black p-3.5 text-sm text-white focus:border-white focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setEvaluationSaved(true)}
                className="min-h-[42px] rounded-lg bg-[#1D4ED8] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                Simpan Evaluasi
              </button>

              <button
                type="button"
                onClick={() => {
                  setReplanOpen((prev) => !prev);
                  setReplanSubmitted(false);
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/30 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Minta Perencanaan Ulang</span>
              </button>
            </div>

            {evaluationSaved && (
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white">
                <CheckCircle2 className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Terima kasih, kami telah menyimpan evaluasi Anda pada riwayat kampanye.</span>
              </p>
            )}

            {replanOpen && (
              <div className="mt-6 rounded-2xl border border-white/25 bg-black p-5">
                <p className="text-xs font-semibold text-white">
                  Formulir Permintaan Perencanaan Ulang
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'Penyesuaian Target Audiens',
                    'Revisi Konsep Visual',
                    'Pembagian Ulang Anggaran Iklan',
                  ].map((focus) => (
                    <button
                      key={focus}
                      type="button"
                      onClick={() => setReplanFocus(focus)}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium text-white transition-colors ${
                        replanFocus === focus
                          ? 'border-[#1D4ED8] bg-[#1D4ED8]'
                          : 'border-white/25 hover:bg-white/10'
                      }`}
                    >
                      {focus}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={replanNotes}
                  onChange={(e) => setReplanNotes(e.target.value)}
                  placeholder="Tuliskan penyesuaian promosi atau fokus produk yang Anda inginkan bulan depan."
                  className="mt-3 w-full rounded-lg border border-white/20 bg-[#161618] p-3 text-xs text-white placeholder:text-white/55 focus:border-white focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setReplanSubmitted(true)}
                    className="min-h-[38px] rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB]"
                  >
                    Kirim Permintaan Revisi Strategi
                  </button>
                  {replanSubmitted && (
                    <span className="text-xs font-medium text-white">
                      Kami telah meneruskan jadwal diskusi ulang ke konsultan Anda.
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Attributable SME Testimonial Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.12] bg-[#161618] p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-white">
                Cerita Nyata dari Mitra UMKM Kami
              </p>
              <blockquote className="mt-4 text-base leading-relaxed text-white">
                “Sebelumnya kami kewalahan mengatur tiga pekerja lepas berbeda untuk desain poster,
                video Reels, dan situs web usaha. Sejak kami bekerja sama dengan HABER MEDIA,
                seluruh materi kampanye tampil seragam dan pesanan daring kami meningkat sebesar{' '}
                <span className="font-mono font-semibold tabular-nums text-white">165%</span>{' '}
                dalam tiga bulan.”
              </blockquote>
            </div>

            <div className="mt-8 border-t border-white/[0.12] pt-5">
              <p className="font-display text-sm font-bold text-white">Raka Pratama</p>
              <p className="mt-0.5 text-xs text-white">
                Pendiri Nusa Specialty Coffee di bidang kuliner dan penyangraian kopi
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
