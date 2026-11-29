import { serviceNames } from "../lib/content";

function Track() {
  return (
    <div className="flex shrink-0 items-center">
      {serviceNames.map((service) => (
        <span key={service} className="flex items-center whitespace-nowrap text-[14px] font-medium text-white/90">
          <span className="mx-3 h-2 w-2 rounded-full bg-green" aria-hidden="true" />
          {service}
        </span>
      ))}
    </div>
  );
}

export default function ServiceMarquee() {
  return (
    <div className="fixed bottom-0 left-0 z-40 h-11 w-full overflow-hidden border-t border-white/10 bg-navy">
      <div className="animate-marquee flex h-full w-max items-center">
        <Track />
        <Track />
      </div>
    </div>
  );
}
