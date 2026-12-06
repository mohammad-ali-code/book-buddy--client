import Image from "next/image";

type CategoryCardProps = {
  title: string;
  description: string;
  image: string;
};

const CategoryCard = ({ title, description, image }: CategoryCardProps) => {
  return (
    <article className="flex flex-col">
      <div className="relative aspect-[416/247] overflow-hidden rounded-lg bg-muted-strong">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-8.75 text-center text-2xl leading-9 font-semibold text-brand">
        {title}
      </h3>
      <p className="mt-2.75 text-center text-base leading-8 text-brand/70">
        {description}
      </p>
    </article>
  );
};

export { CategoryCard };
