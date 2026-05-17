import React, { useEffect } from 'react';
import { 
  X, 
  ChevronRight, 
  Mail,
  Globe
} from 'lucide-react';

// Highly accurate, official WhatsApp SVG icon
const WhatsAppIcon = ({ size = 20, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    {...props}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// Standard vector path for official Instagram icon
const InstagramIcon = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SupportModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes supportFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes supportScaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .support-overlay {
          animation: supportFadeIn 150ms ease-out forwards;
        }
        .support-card {
          animation: supportScaleUp 150ms ease-out forwards;
        }
      `}</style>

      {/* Overlay Background */}
      <div 
        onClick={onClose}
        className="support-overlay fixed inset-0 z-[100] bg-black/30 backdrop-blur-[2px] flex items-center justify-center p-4"
      >
        {/* Modal Card */}
        <div 
          onClick={(e) => e.stopPropagation()}
          className="support-card w-full max-w-[360px] bg-white border-[0.5px] border-slate-200/60 rounded-[14px] shadow-[0_12px_40px_rgba(0,180,216,0.12)] overflow-hidden flex flex-col"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between p-5 pb-3">
            <div className="flex items-center gap-2.5">
              <img 
                src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png" 
                alt="Botik Logo" 
                className="w-8 h-8 object-contain shrink-0" 
              />
              <h3 className="text-[16px] font-semibold text-slate-800">Need help?</h3>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all border-none bg-transparent outline-none"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Subtitle */}
          <div className="px-5 pb-4">
            <p className="text-[13px] text-slate-400 leading-normal">
              We're here for you. Reach out anytime.
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-100 mx-5"></div>

          {/* Contact Options */}
          <div className="p-5 space-y-2.5">
            {/* WhatsApp */}
            <a 
              href="https://wa.me/918547261758" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:border-slate-100/80 hover:bg-slate-50/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                  <WhatsAppIcon size={20} />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800">WhatsApp</h4>
                  <p className="text-xs text-slate-400 font-medium">+91 85472 61758</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 group-hover:translate-x-0.5 transition-all" />
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com/sufiyan_salaam" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:border-slate-100/80 hover:bg-slate-50/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-500 flex items-center justify-center shrink-0">
                  <InstagramIcon size={20} />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800">Instagram</h4>
                  <p className="text-xs text-slate-400 font-medium">@sufiyan_salaam</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 group-hover:translate-x-0.5 transition-all" />
            </a>

            {/* Email */}
            <a 
              href="mailto:sufiyansalam2006@gmail.com" 
              className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:border-slate-100/80 hover:bg-slate-50/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                  <Mail size={20} className="fill-blue-500/10" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800">Email</h4>
                  <p className="text-xs text-slate-400 font-medium">sufiyansalam2006@gmail.com</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 group-hover:translate-x-0.5 transition-all" />
            </a>

            {/* Website */}
            <a 
              href="https://sufiyansalaam.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:border-slate-100/80 hover:bg-slate-50/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0">
                  <Globe size={20} />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-slate-800">Website</h4>
                  <p className="text-xs text-slate-400 font-medium">sufiyansalaam.com</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>

          {/* Footer strip */}
          <div className="bg-slate-50 border-t border-slate-100 p-4 rounded-b-[14px] text-center">
            <span className="text-[12px] text-slate-400 font-medium tracking-wide">
              We usually respond within a few hours
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default SupportModal;
