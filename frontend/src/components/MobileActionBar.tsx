import type { FC } from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';

interface MobileActionBarProps {
  phone?: string;
  whatsappNumber?: string;
}

export const MobileActionBar: FC<MobileActionBarProps> = ({
  phone = '(645) 246-5248',
  whatsappNumber = '16452465248',
}) => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const cleanWhatsapp = (whatsappNumber || phone).replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Hello MITG Team, I am interested in inquiring about your heavy equipment inventory.'
  )}`;

  const handleQuoteClick = () => {
    const el = document.getElementById('request-quote') || document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/quote';
    }
  };

  return (
    <nav
      aria-label="Mobile Quick Contact"
      className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c121e]/95 backdrop-blur-md border-t-2 border-amber-500 shadow-2xl px-2 py-2 flex items-center justify-around gap-1"
    >
      {/* 1. Phone Call */}
      <a
        href={`tel:${cleanPhone}`}
        className="flex-1 flex flex-col items-center justify-center py-1 text-neutral-300 hover:text-amber-400 active:scale-95 transition-transform"
      >
        <Phone className="w-4 h-4 text-amber-500 mb-0.5" />
        <span className="text-[10px] font-black uppercase tracking-wider">Call Sales</span>
      </a>

      {/* 2. WhatsApp Direct */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-1 text-neutral-300 hover:text-emerald-400 active:scale-95 transition-transform"
      >
        <MessageCircle className="w-4 h-4 text-[#25D366] mb-0.5 fill-current" />
        <span className="text-[10px] font-black uppercase tracking-wider">WhatsApp</span>
      </a>

      {/* 3. Get Quote CTA */}
      <button
        type="button"
        onClick={handleQuoteClick}
        className="flex-[1.2] bg-amber-500 hover:bg-amber-400 text-black py-2 px-3 text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>Get Quote</span>
      </button>
    </nav>
  );
};
