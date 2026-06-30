import { type ReactNode, useState } from "react";
import { cn } from "../utils/cn";

type VisualPlaceholderProps = {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  lazy?: boolean;
  children?: ReactNode;
};

export default function VisualPlaceholder({
  src,
  fallbackSrc,
  alt,
  className,
  imageClassName,
  lazy = true,
  children,
}: VisualPlaceholderProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAvailable, setIsAvailable] = useState(Boolean(src));

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[4px] bg-[#D4A574]/30 text-[#6B4226]",
        className,
      )}
    >
      <div className="absolute inset-0 opacity-70 placeholder-grain" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center px-6 text-center font-measure text-[11px] uppercase tracking-[0.28em] text-[#6B4226]/60">
        {children}
      </div>
      {isAvailable && currentSrc ? (
        <img
          src={currentSrc}
          alt={alt}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            if (fallbackSrc && currentSrc !== fallbackSrc) {
              setCurrentSrc(fallbackSrc);
              setIsLoaded(false);
              return;
            }

            setIsAvailable(false);
          }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition duration-700 ease-out",
            isLoaded ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-md",
            imageClassName,
          )}
        />
      ) : null}
    </div>
  );
}