import Image from "next/image";

const icons = {
  phone: { src: "/icons/phone.svg", width: 15, height: 20 },
} as const;

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  className?: string;
};

/**
 * The phone icon exported from the Figma file, rendered at its intrinsic size.
 * It is decorative: the control that uses it carries its own accessible label.
 */
const FigmaIcon = ({ name, className }: IconProps) => {
  const { src, width, height } = icons[name];

  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      unoptimized
      aria-hidden
      className={className}
    />
  );
};

export { FigmaIcon };
