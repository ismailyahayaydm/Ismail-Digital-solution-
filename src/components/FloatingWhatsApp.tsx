import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  whatsappUrl: string;
}

export function FloatingWhatsApp({ whatsappUrl }: FloatingWhatsAppProps) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ismail Digital Solutions on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#eab308]/45 bg-[#06281c] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:border-[#eab308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eab308] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 text-[#eab308]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
