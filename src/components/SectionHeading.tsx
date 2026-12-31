interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2.5 font-mono text-xs tabular-nums tracking-wider text-blue-400/90">
        {index}.
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#A1A7B3]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
