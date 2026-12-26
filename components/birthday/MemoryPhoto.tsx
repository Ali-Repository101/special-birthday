import { useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import { gallery, type Memory } from "@/config/birthday";
import { Blossom } from "./Shapes";

const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/.+?\/image\/upload\/)(.+)$/;

/** Asks Cloudinary for a right-sized, compressed copy of the photo. */
function cloudinaryLoader({ src, width }: ImageLoaderProps) {
  return src.replace(CLOUDINARY_UPLOAD, `$1f_auto,q_auto,c_limit,w_${width}/$2`);
}

type MemoryPhotoProps = {
  memory: Memory;
  sizes: string;
  fit: "cover" | "contain";
  /** Reports the photo's width divided by its height once it loads. */
  onShape?: (ratio: number) => void;
};

/** Fills its parent. Any image URL works without touching next.config.ts. */
export function MemoryPhoto({ memory, sizes, fit, onShape }: MemoryPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-blush p-3 text-plum">
        <Blossom className="h-12 w-12" color="#ff9dbf" />
        <span className="font-hand text-lg leading-tight">{gallery.fallback}</span>
      </span>
    );
  }

  const isCloudinary = CLOUDINARY_UPLOAD.test(memory.src);
  return (
    <Image
      src={memory.src}
      alt={memory.alt}
      fill
      sizes={sizes}
      loader={isCloudinary ? cloudinaryLoader : undefined}
      unoptimized={!isCloudinary}
      draggable={false}
      onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) =>
        onShape?.(naturalWidth / naturalHeight)
      }
      onError={() => setFailed(true)}
      className={fit === "cover" ? "object-cover" : "object-contain"}
    />
  );
}
