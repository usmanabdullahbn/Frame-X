import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  // Product detail pages already have a dedicated prominent WhatsApp configurator CTA
  if (pathname.startsWith('/product/')) return null;

  return (
    <a
      href={buildWhatsAppUrl(
        'Hello Frame-X Team, I am browsing your website and would like a quotation.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get instant quotation on WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#25D366]/35 transition-all hover:bg-[#1DA851] hover:scale-105 active:scale-95"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
      <MessageCircle className="relative h-5 w-5" />
      <span className="relative hidden sm:inline">Get Quotation</span>
    </a>
  );
}
