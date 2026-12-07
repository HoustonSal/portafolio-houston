import Image from "next/image";

export function SampleFigure({
  src,
  alt,
  caption,
  ratio = "3 / 2",
  narrow = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  narrow?: boolean;
}) {
  return (
    <figure
      className={narrow ? "figure narrow" : "figure"}
      style={{ "--ratio": ratio } as React.CSSProperties}
    >
      <div className="figure-frame">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 900px) 100vw, 720px"
        />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
