"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ExternalLink } from "lucide-react";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true, // client snapshot
    () => false, // server snapshot
  );
}

interface FeaturePreviewImageProps {
  previewImage: string | { light: string; dark: string };
  slug: string;
  featureName: string;
}

export function FeaturePreviewImage({
  previewImage,
  slug,
  featureName,
}: FeaturePreviewImageProps) {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <div className="aspect-[1200/675] w-full animate-pulse rounded-xl border border-brand/10 bg-card/95" />
    );
  }

  const src =
    typeof previewImage === "string"
      ? previewImage
      : resolvedTheme === "dark"
        ? previewImage.dark
        : previewImage.light;

  return (
    <Link
      href={`/preview/${slug}`}
      className="group relative block overflow-hidden rounded-xl border border-brand/10 bg-card/95"
    >
      <Image
        key={src}
        src={src}
        alt={`${featureName} preview`}
        width={1200}
        height={675}
        className="w-full object-cover"
        loading="eager"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <span className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
          Live Preview
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
