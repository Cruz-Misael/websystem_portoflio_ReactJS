"use client";

import { useRef, useState } from "react";
import { UploadCloud, LoaderCircle, X, Film, ImageIcon } from "lucide-react";
import type { MediaItem } from "@/lib/content-types";
import { uploadFile } from "@/lib/upload-client";

type Props = {
  useBlob: boolean;
  multiple?: boolean;
  value: MediaItem[];
  onChange: (items: MediaItem[]) => void;
  label?: string;
};

export default function MediaUploader({
  useBlob,
  multiple = false,
  value,
  onChange,
  label = "Anexar mídia",
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);
    setError("");
    try {
      const uploaded: MediaItem[] = [];
      const list = Array.from(files);
      for (let i = 0; i < list.length; i++) {
        setProgress(`Enviando ${i + 1}/${list.length}…`);
        uploaded.push(await uploadFile(list[i], useBlob));
      }
      onChange(multiple ? [...value, ...uploaded] : uploaded.slice(-1));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
      setProgress("");
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function remove(url: string) {
    onChange(value.filter((m) => m.url !== url));
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple={multiple}
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        className="flex items-center gap-2 rounded-xl border border-dashed border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-zinc-300 hover:border-accent-500 disabled:opacity-60 transition"
      >
        {busy ? (
          <LoaderCircle size={16} className="animate-spin" />
        ) : (
          <UploadCloud size={16} />
        )}
        {busy ? progress || "Enviando…" : label}
      </button>

      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}

      {value.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {value.map((m) => (
            <div
              key={m.url}
              className="group relative h-20 w-28 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950"
            >
              {m.type === "video" ? (
                <video src={m.url} muted className="h-full w-full object-cover" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={m.url}
                  alt=""
                  className="h-full w-full object-cover"
                />
              )}
              <span className="absolute bottom-1 left-1 rounded bg-black/60 p-1 text-zinc-300">
                {m.type === "video" ? (
                  <Film size={12} />
                ) : (
                  <ImageIcon size={12} />
                )}
              </span>
              <button
                type="button"
                onClick={() => remove(m.url)}
                className="absolute right-1 top-1 rounded-full bg-black/70 p-1 text-white opacity-0 group-hover:opacity-100 transition"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
