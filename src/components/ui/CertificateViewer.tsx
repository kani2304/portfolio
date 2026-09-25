import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Award, ShieldCheck, ExternalLink, FileText } from 'lucide-react';
import type { VictoryAchievement } from '../../types/portfolio';
import { JapaneseStamp } from '../manga/JapaneseStamp';

interface CertificateViewerProps {
  victory: VictoryAchievement | null;
  onClose: () => void;
}

export const CertificateViewer: React.FC<CertificateViewerProps> = ({ victory, onClose }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (victory) {
      setZoomLevel(1); // Reset zoom
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [victory, onClose]);

  const isPodium = victory?.rankBadge?.includes('1ST') || victory?.award?.includes('1ST');

  return (
    <AnimatePresence>
      {victory && victory.certificateImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink-950/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[94vh] flex flex-col bg-paper-card ink-border-thick shadow-ink-xl overflow-hidden focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between p-3.5 sm:p-4 bg-paper border-b-2 border-ink-900 gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Award className="w-5 h-5 text-vermilion flex-shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[10px] text-vermilion font-bold tracking-widest uppercase">
                      OFFICIAL PROOF // {victory.rankBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] bg-ink-900 text-paper px-1.5 py-0.5">
                      <ShieldCheck className="w-3 h-3 text-vermilion" />
                      AUTHENTICATED
                    </span>
                  </div>
                  <h3 id="cert-title" className="font-display text-lg sm:text-2xl font-bold uppercase text-ink-900 leading-tight truncate">
                    {victory.event}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {/* External Registry Verification Link */}
                {victory.verificationUrl && (
                  <a
                    href={victory.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="cta"
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-vermilion text-paper font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-vermilion-dark transition-colors shadow-ink-sm"
                    title="Open official verification registry"
                  >
                    <span>VERIFY CREDENTIAL</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {/* PDF Document View Link */}
                {victory.certificatePdf && (
                  <a
                    href={victory.certificatePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="cta"
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-paper border border-ink-900 text-ink-900 font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-ink-900 hover:text-paper transition-colors shadow-ink-sm"
                    title="Open official PDF document"
                  >
                    <FileText className="w-3 h-3" />
                    <span>PDF</span>
                  </a>
                )}

                {/* Zoom Controls */}
                <button
                  onClick={() => setZoomLevel((prev) => Math.min(prev + 0.25, 2.0))}
                  data-cursor="cta"
                  className="p-1.5 border border-ink-900 bg-paper hover:bg-paper-dark transition-colors cursor-pointer"
                  title="Zoom In"
                  aria-label="Zoom in on certificate"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoomLevel((prev) => Math.max(prev - 0.25, 0.75))}
                  data-cursor="cta"
                  className="p-1.5 border border-ink-900 bg-paper hover:bg-paper-dark transition-colors cursor-pointer"
                  title="Zoom Out"
                  aria-label="Zoom out on certificate"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  data-cursor="cta"
                  className="p-1.5 border-2 border-ink-900 bg-paper hover:bg-ink-900 hover:text-paper transition-colors ml-1 cursor-pointer"
                  aria-label="Close certificate lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Certificate Display Area */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-paper-dark/60 flex items-center justify-center min-h-[320px]">
              <div
                className="transition-transform duration-200 ease-out max-w-full"
                style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
              >
                <img
                  src={victory.certificateImage}
                  alt={`${victory.event} Certificate`}
                  className="max-h-[66vh] w-auto object-contain border-4 border-ink-900 shadow-ink-lg bg-paper mx-auto"
                />
              </div>
            </div>

            {/* Modal Bottom Metadata */}
            <div className="p-3 sm:p-3.5 bg-paper border-t-2 border-ink-900 flex flex-wrap items-center justify-between text-xs font-mono text-ink-800 gap-2">
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span>ISSUER: {victory.organization}</span>
                <span>DATE: {victory.date}</span>
                {victory.verificationUrl ? (
                  <a
                    href={victory.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-vermilion hover:underline font-bold inline-flex items-center gap-1"
                  >
                    REGISTRY: VERIFIED ONLINE <ExternalLink className="w-3 h-3" />
                  </a>
                ) : victory.verificationCode ? (
                  <span className="hidden sm:inline">CODE: {victory.verificationCode}</span>
                ) : (
                  <span className="hidden sm:inline">VERIFICATION: IN-PERSON EXCELLENCE</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <JapaneseStamp
                  kanji={isPodium ? '金賞' : '認定'}
                  subtext={isPodium ? 'PODIUM' : 'CERTIFIED'}
                  size="sm"
                />
                <button
                  onClick={onClose}
                  className="underline hover:text-vermilion uppercase font-bold text-[11px] cursor-pointer"
                >
                  CLOSE [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

