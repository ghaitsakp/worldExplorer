import React, { useState } from 'react';
import { CheckCircle2, Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const iosGuideModal = showIOSGuide ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={() => setShowIOSGuide(false)}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border-2 border-sky-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-sky-100 text-[#2589D8] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-800">
              Pasang di iPhone / iPad
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowIOSGuide(false)}
            aria-label="Tutup panduan"
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ol className="space-y-2.5 text-sm text-slate-700 leading-relaxed list-decimal list-inside">
          <li>
            Ketuk tombol{' '}
            <span className="inline-flex items-center gap-1 font-extrabold text-[#2589D8]">
              <Share className="w-3.5 h-3.5" /> Bagikan (Share)
            </span>{' '}
            di bilah Safari.
          </li>
          <li>
            Gulir ke bawah lalu pilih{' '}
            <span className="font-extrabold text-slate-900">
              Tambahkan ke Layar Utama (Add to Home Screen)
            </span>
            .
          </li>
          <li>
            Ketuk <span className="font-extrabold text-slate-900">Tambah</span> untuk membuka{' '}
            <span className="font-bold">WORLD EXPLORER</span> seperti aplikasi native.
          </li>
        </ol>

        <button
          type="button"
          onClick={() => setShowIOSGuide(false)}
          className="w-full py-3 rounded-2xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white font-display font-bold text-sm cursor-pointer"
        >
          Mengerti
        </button>
      </div>
    </div>
  ) : null;

  if (variant === 'header') {
    // Auto-hide header install CTA once installed in standalone mode
    if (isInstalled) {
      return null;
    }

    if (isInstallable) {
      return (
        <button
          type="button"
          onClick={install}
          className="px-3 py-2 rounded-xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 shadow-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Pasang App</span>
        </button>
      );
    }

    if (isIOS) {
      return (
        <>
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#2589D8] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Pasang iOS</span>
          </button>
          {iosGuideModal}
        </>
      );
    }

    return null;
  }

  // Settings card variant
  return (
    <>
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              isInstalled ? 'bg-emerald-50 text-emerald-600' : 'bg-sky-50 text-[#2589D8]'
            }`}
          >
            {isInstalled ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <Smartphone className="w-6 h-6" />
            )}
          </div>
          <div>
            <p className="text-xs font-extrabold text-[#2589D8]">
              Aplikasi Web Progresif (PWA)
            </p>
            <h2 className="font-display font-bold text-lg text-slate-800">
              {isInstalled ? 'World Explorer Sudah Terinstal' : 'Pasang Aplikasi di Perangkat'}
            </h2>
            <p className="text-xs text-slate-500">
              {isInstalled
                ? 'Kamu sedang menjalankan World Explorer dalam mode aplikasi penuh.'
                : isInstallable
                ? 'Pasang di layar utama HP atau desktop untuk akses cepat dan dukungan mode offline.'
                : isIOS
                ? 'Buka menu Bagikan di Safari lalu pilih Tambahkan ke Layar Utama.'
                : 'Buka di tab browser penuh lalu pilih menu Instal Aplikasi (ikon + di bilah alamat) untuk memasang.'}
            </p>
          </div>
        </div>

        {!isInstalled && isInstallable && (
          <button
            type="button"
            onClick={install}
            className="game-btn-3d cursor-pointer px-5 py-2.5 rounded-xl bg-[#65D69A] hover:bg-[#4dc988] text-white text-xs font-extrabold shadow-[0_3px_0_#2EA065] flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            Pasang Sekarang
          </button>
        )}

        {!isInstalled && !isInstallable && isIOS && (
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#2589D8] text-xs font-extrabold cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
          >
            <Share className="w-4 h-4" />
            Cara Pasang di iOS
          </button>
        )}

        {isInstalled && (
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 bg-emerald-50 px-3.5 py-2 rounded-xl">
            <CheckCircle2 className="w-4 h-4" />
            Terinstal
          </span>
        )}
      </div>
      {iosGuideModal}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-2xl bg-amber-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-lg border border-amber-300">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Mode Offline — Data permainan tersimpan tetap aktif.</span>
    </div>
  );
};
