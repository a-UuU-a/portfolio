"use client";

import { FileText, Film, Music2, Shapes } from "lucide-react";
import { useState } from "react";
import type { PostData } from "@/lib/posts";

export default function BlogCardPreview({ cover, coverKind, coverLabel }: Pick<PostData, "cover" | "coverKind" | "coverLabel">) {
  const [failed, setFailed] = useState<string>();
  const image = cover && cover !== failed;
  const fallback = coverKind === "p5" ? { Icon: Shapes, label: "p5.js" }
    : coverKind === "video" ? { Icon: Film, label: coverLabel ?? "動画" }
      : coverKind === "audio" ? { Icon: Music2, label: "音声" }
        : coverKind === "pdf" ? { Icon: FileText, label: "PDF" } : undefined;
  if (!image && !fallback) return null;
  return <div className="my-2 min-h-0 flex-1 overflow-hidden rounded bg-gray-50">
    {image ? <img src={cover} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"
      className="h-full w-full object-contain" onError={() => setFailed(cover)} />
      : fallback && <span className="grid h-full content-center justify-items-center gap-1 text-xs text-gray-600">
        <fallback.Icon size={18} aria-hidden="true" />{fallback.label}
      </span>}
  </div>;
}
