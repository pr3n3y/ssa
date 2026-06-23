const words = ["ADOPT", "NURTURE", "DELIVER"];

export default function MarqueeStrip() {
  const items = Array(12).fill(words).flat();

  const renderItem = (word: string, i: number, keyPrefix = "") => {
    const isOutline = i % 2 === 1;
    return (
      <span
        key={`${keyPrefix}${i}`}
        className="flex items-center flex-shrink-0 w-fit"
      >
        <span
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-widest mx-2 lg:mx-3"
          style={
            isOutline
              ? { color: "transparent", WebkitTextStroke: "1.5px #A4C72E" }
              : { color: "#A4C72E" }
          }
        >
          {word}
        </span>
        <span className="text-base sm:text-lg lg:text-xl font-bold mx-4 sm:mx-7 lg:mx-10" style={{ color: "#A4C72E" }}>
          ·
        </span>
      </span>
    );
  };

  return (
    <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 sm:pb-20 lg:pb-28 w-full bg-white overflow-hidden border-y border-gray-100">
      <div className="flex w-max animate-marquee">
        {items.map((word, i) => renderItem(word, i))}
        {items.map((word, i) => renderItem(word, i, "dup-"))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
          will-change: transform;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
