type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  centered?: boolean;
};

const SectionHeading = ({
  id,
  eyebrow,
  title,
  centered = false,
}: SectionHeadingProps) => {
  return (
    <div
      className={
        centered
          ? "flex flex-col items-center gap-3 text-center"
          : "flex flex-col gap-3"
      }
    >
      <div
        className={
          centered
            ? "flex items-center justify-center gap-3 text-sm font-bold tracking-widest text-brand-accent"
            : "flex items-center gap-3 text-sm font-bold tracking-widest text-brand-accent"
        }
      >
        <span aria-hidden className="h-0.5 w-8.25 bg-brand-accent" />
        <span>{eyebrow}</span>
      </div>
      <h2 id={id} className="text-[32px] leading-11 font-bold text-brand">
        {title}
      </h2>
    </div>
  );
};

export { SectionHeading };
