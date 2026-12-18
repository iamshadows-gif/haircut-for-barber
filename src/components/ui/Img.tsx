import type { ImgHTMLAttributes } from "react";
import { asset } from "../../utils/asset";

interface ImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  src: string;
  alt: string;
  /** Above-the-fold images should be eager and high priority */
  priority?: boolean;
}

/** Image wrapper: resolves config paths, lazy-loads below the fold, decodes async. */
export function Img({ src, alt, priority = false, ...rest }: ImgProps) {
  return (
    <img
      src={asset(src)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      {...rest}
    />
  );
}
