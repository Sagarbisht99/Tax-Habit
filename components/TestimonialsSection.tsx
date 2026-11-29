import TestimonialSlider from "./TestimonialSlider";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8">
        <div className="text-center">
          <h2 className="relative inline-block text-[28px] font-bold text-navy sm:text-[34px]">
            <span className="absolute -left-3 -top-3 h-[70px] w-[70px] border-2 border-green/30" aria-hidden="true" />
            Feedback From Our Clients
          </h2>
          <p className="mx-auto mt-6 max-w-[900px] text-[16px] leading-[1.7] text-[#333] sm:text-[17px]">
            Tired of compliance services that don&apos;t understand your business? Our team of experienced
            accountants and tax consultants knows what growing Indian businesses need. See what our clients say:
          </p>
        </div>

        <TestimonialSlider />
      </div>
    </section>
  );
}
