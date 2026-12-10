export default function SectionTitle({
  topTag = "",
  title = "",
  subtitle = "",
  centered = true,
  dark = false,
}) {
  return (
    <div className={centered ? "text-center mb-8 md:mb-10" : "mb-8 md:mb-10"}>
      {topTag && (
        <div
          className={`flex items-center gap-3 mb-2 ${
            centered ? "justify-center" : "justify-start"
          }`}
        >
          <span className="h-[1.5px] w-10 md:w-14 bg-gradient-to-r from-transparent via-saffron to-saffron-dark rounded-full" />
          <span
            className={`text-sm md:text-base font-bold tracking-wide ${
              dark ? "text-saffron-light" : "text-saffron-dark"
            }`}
          >
            {topTag}
          </span>
          <span className="h-[1.5px] w-10 md:w-14 bg-gradient-to-l from-transparent via-saffron to-saffron-dark rounded-full" />
        </div>
      )}

      {title && (
        <div className="inline-block relative">
          <h2
            className={`font-display text-2xl sm:text-3xl md:text-4xl leading-snug ${
              dark ? "text-white" : "text-maroon-dark"
            }`}
          >
            {title}
          </h2>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="h-1 w-8 rounded-full bg-saffron" />
            <span className="h-2 w-2 rotate-45 bg-maroon" />
            <span className="h-1 w-8 rounded-full bg-saffron" />
          </div>
        </div>
      )}

      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-sm md:text-base leading-relaxed ${
            centered ? "mx-auto" : ""
          } ${dark ? "text-cream/90" : "text-stone-700"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}