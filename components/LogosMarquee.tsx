import Image from "next/image";

const logos = [
  { name: "iDerive", color: "#1D4ED8", image: "/assets/iderive.svg" },
  { name: "MarketForce", color: "#374151", image: "/assets/marketforce.svg" },
  { name: "Amazintelligence", color: "#111827", image: "/assets/amazelligence.svg" },
  { name: "ERGODE", color: "#1D4ED8", image: "/assets/ergode.svg" },
  { name: "MissionDarkness", color: "#111827", image: "/assets/missiondarkness.svg" },
  { name: "ArgoMetrix", color: "#374151", image: "/assets/argometrix.svg" },
  { name: "AMZSTER", color: "#1D4ED8", image: "/assets/amzster.svg" },
  { name: "amazify", color: "#374151", image: "/assets/amazify.svg" },
  { name: "asin.tools", color: "#111827", image: "/assets/asinwiser.svg" },
];

export default function LogosMarquee() {
  const doubled = [...logos, ...logos];

  return (
    <section className="bg-white border-y border-gray-100 py-8">
      <p className="text-center text-[15px] font-semibold tracking-wide text-gray-800 mb-7">
        <span className="text-gradient-brand font-bold">
          Trusted
        </span>{" "}
        by US &amp; Global Sellers, Agencies &amp; Aggregators
      </p>

      <div className="overflow-hidden relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-white to-transparent z-10" />

        <div className="flex animate-marquee">
          {doubled.map((logo, i) => (
            <div
              key={i}
              className="flex items-center shrink-0 px-8"
            >
              <Image src={logo.image || ""} alt={logo.name} width={148} height={30} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
