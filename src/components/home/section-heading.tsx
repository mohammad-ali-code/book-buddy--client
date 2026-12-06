type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
};

const SectionHeading = ({ id, eyebrow, title }: SectionHeadingProps) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3 text-sm font-bold tracking-widest text-brand-accent">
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
