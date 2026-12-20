import { useState } from 'react';
import { MessageCircle, ArrowUpRight, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/agencyData';

const QUICK_TOPICS = [
  'Konsultasi Paket Growth Rp 2.500.000 setiap bulan',
  'Pembuatan Situs Web UMKM dan Hosting',
  'Produksi Video Promosi Reels dan TikTok',
];

export default function WhatsAppFloatingButton() {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [customNote, setCustomNote] = useState('');

  const composedMessage = `Halo tim HABER MEDIA, saya ingin berdiskusi mengenai ${selectedTopic}.${
    customNote.trim() ? ` Keterangan tambahan mengenai usaha saya: ${customNote.trim()}` : ''
  }`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    composedMessage
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Konsultasi WhatsApp HABER MEDIA"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-white/20 bg-[#141418] p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-white/70">
                Konsultasi Cepat melalui WhatsApp
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-white">
                Ceritakan Target Penjualan Usaha Anda
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup panel WhatsApp"
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`block w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  selectedTopic === topic
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                    : 'border-white/15 bg-black text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <textarea
            rows={2}
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder="Anda dapat menulis bidang usaha secara singkat di sini."
            className="mt-3 w-full rounded-lg border border-white/20 bg-black p-2.5 text-xs text-white placeholder:text-white/50 focus:border-white focus:outline-none"
          />

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <span>Hubungi Tim via WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Buka konsultasi WhatsApp"
        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-white/25 bg-[#141418] px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-colors duration-150 hover:border-[#1D4ED8] hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
        <span className="whitespace-nowrap">Konsultasi WhatsApp</span>
      </button>
    </div>
  );
}
