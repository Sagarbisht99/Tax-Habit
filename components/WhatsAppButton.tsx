import { WhatsAppIcon } from "./Icons";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918076569863"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-[64px] left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#00A832] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition hover:brightness-110"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
