import { PhoneIcon } from "./Icons";

export default function CallButton() {
  return (
    <a
      href="tel:+918076569863"
      aria-label="Call Tax Habit"
      className="group fixed bottom-[140px] left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#1257B8] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-300 hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-white/25" aria-hidden="true" />
      <PhoneIcon className="relative h-5 w-5 fill-white" />
    </a>
  );
}
