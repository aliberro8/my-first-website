import { useMemo, useState } from "react";

type Props = {
  src: string;
  fallbacks?: string[];
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
};

export default function SmartImage({ src, fallbacks = [], alt, className, loading = "lazy" }: Props) {
  const sources = useMemo(() => [src, ...fallbacks].filter(Boolean), [src, fallbacks]);
  const [index, setIndex] = useState(0);

  return (
    <img
      src={sources[Math.min(index, sources.length - 1)]}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => {
        setIndex((i) => (i < sources.length - 1 ? i + 1 : i));
      }}
    />
  );
}
