import Image from "next/image";

function poseFor(pathname: string) {
  switch (pathname.split("/")[1]) {
    case "courses":
    case "lessons":
      return "read";
    case "daily":
      return "leap";
    case "studio":
      return "ride";
    default:
      return "rest";
  }
}

/** On the homepage, the dot travels between the letters and lands on the symbol. */
export default function SpringBrand({ pathname = "" }: { pathname?: string }) {
  if (pathname === "/") {
    return (
      <picture className="-ml-1.5 block shrink-0">
        <source
          media="(prefers-reduced-motion: no-preference)"
          srcSet="/brand/spring/one-dot.webp"
          type="image/webp"
        />
        <Image
          src="/brand/spring/one-dot.svg"
          alt="Investing Studio"
          width={142}
          height={66}
          loading="eager"
          unoptimized
        />
      </picture>
    );
  }

  const inHeader = Boolean(pathname);
  return (
    <span className="-ml-1.5 flex w-fit shrink-0 items-center">
      <Image
        src={`/brand/spring/${poseFor(pathname)}.svg`}
        alt=""
        width={inHeader ? 52 : 44}
        height={inHeader ? 66 : 56}
        loading={inHeader ? "eager" : "lazy"}
        unoptimized
      />
      <Image
        src="/brand/spring/wordmark.svg"
        alt="Investing Studio"
        width={inHeader ? 90 : 76}
        height={inHeader ? 37 : 31}
        loading={inHeader ? "eager" : "lazy"}
        unoptimized
      />
    </span>
  );
}
