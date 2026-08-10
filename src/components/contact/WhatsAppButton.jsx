import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <a
        href="https://wa.me/250790122828"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl hover:bg-green-600 hover:scale-110 transition-all duration-300"
      >
        <MessageCircle size={26} />
        <span
          className="absolute right-20 opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap"
        >
          Chat with us on WhatsApp
        </span>
      </a>
    </div>
  );
}
