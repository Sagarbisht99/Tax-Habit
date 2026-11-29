import Breadcrumb from "./Breadcrumb";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-hero py-16">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <Breadcrumb />
        <p className="animate-fade-in text-[15px] font-semibold uppercase tracking-[0.2em] text-green">{eyebrow}</p>
        <h1 className="animate-fade-up relative mt-3 inline-block max-w-[900px] text-[34px] font-bold leading-[1.2] text-navy sm:text-[44px]">
          <span className="absolute -left-3 -top-3 h-[80px] w-[80px] border-2 border-green/30" aria-hidden="true" />
          {title}
        </h1>
        <p className="animate-fade-up mt-6 max-w-[750px] text-[17px] leading-[1.75] text-[#333] sm:text-[17px]" style={{ animationDelay: "120ms" }}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}
