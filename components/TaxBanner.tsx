import Image from "next/image";

export default function TaxBanner() {
  return (
    <section className="bg-white py-6">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] bg-navy px-6 py-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:px-[50px] md:py-[50px]">
          <div>
            <h2 className="max-w-[620px] text-[28px] font-semibold leading-[1.2] text-white sm:text-[34px]">
              GST &amp; ITR filing that saves you up to 70% on compliance costs.
            </h2>

            <p className="mt-6 text-[17px] font-medium text-[#54D98C] md:text-[18px]">
              GST Return Filing &amp; ITR for Businesses Starts at &#8377;999
            </p>
            <p className="mt-3 text-[17px] font-medium text-white md:text-[17px]">
              (Individual ITR starts at &#8377;499).
            </p>

            <a
              href="https://www.meruaccounting.com/what-we-do/tax-return-for-business-owners/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-[7px] bg-green px-5 py-[13px] text-[16px] font-medium text-white transition hover:brightness-110"
            >
              View Pricing for Businesses
            </a>
          </div>

          <div className="flex justify-center md:justify-end">
            <Image
              src="/images/tax-banner.webp"
              alt="GST and ITR filing with calculator and savings illustration"
              width={481}
              height={229}
              className="h-auto w-full max-w-[480px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
