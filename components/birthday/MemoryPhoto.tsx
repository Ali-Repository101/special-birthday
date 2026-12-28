import { useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import { gallery, type Memory } from "@/config/birthday";
import { Blossom } from "./Shapes";

const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/.+?\/image\/upload\/)(.+)$/;
const CLOUDINARY_VIDEO = /^(https:\/\/res\.cloudinary\.com\/.+?\/video\/upload\/)(.+)\.\w+$/;

/** Asks Cloudinary for a right-sized, compressed copy of the photo. */
function photoLoader({ src, width }: ImageLoaderProps) {
  return src.replace(CLOUDINARY_UPLOAD, `$1f_auto,q_auto,c_limit,w_${width}/$2`);
}

/** Asks Cloudinary for one still frame of the video. */
function coverLoader(second: number) {
  return ({ src, width }: ImageLoaderProps) =>
    src.replace(CLOUDINARY_VIDEO, `$1f_jpg,q_auto,c_limit,so_${second},w_${width}/$2.jpg`);
}

function loaderFor(memory: Memory) {
  if (memory.type === "video") {
    return CLOUDINARY_VIDEO.test(memory.src) ? coverLoader(memory.coverAt) : undefined;
  }
  return CLOUDINARY_UPLOAD.test(memory.src) ? photoLoader : undefined;
}

type MemoryPhotoProps = {
  memory: Memory;
  sizes: string;
  fit: "cover" | "contain";
  /** Reports the picture's width divided by its height once it loads. */
  onShape?: (ratio: number) => void;
};

/**
 * Shows a photo, or the cover picture of a video. Fills its parent. Any image
 * URL works without touching next.config.ts.
 */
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

  const loader = loaderFor(memory);
  return (
    <Image
      src={memory.src}
      alt={memory.alt}
      fill
      sizes={sizes}
      loader={loader}
      unoptimized={!loader}
      draggable={false}
      onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) =>
        onShape?.(naturalWidth / naturalHeight)
      }
      onError={() => setFailed(true)}
      style={{ objectPosition: fit === "cover" ? memory.focus : undefined }}
      className={fit === "cover" ? "object-cover" : "object-contain"}
    />
  );
}
