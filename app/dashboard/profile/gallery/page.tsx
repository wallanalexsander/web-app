"use client";

import { useState } from "react";
import Link from "next/link";
import { currentAthlete } from "@/lib/mock-data";
import {
  ArrowLeft,
  Plus,
  GripVertical,
  Trash2,
  X,
  ImageIcon,
} from "lucide-react";

export default function GalleryPage() {
  const [photos, setPhotos] = useState(currentAthlete.gallery);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleRemove = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAdd = () => {
    const newId = `g${Date.now()}`;
    setPhotos((prev) => [
      ...prev,
      { id: newId, url: "", order: prev.length },
    ]);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/profile"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Galeria de Fotos
            </h1>
            <p className="text-sm text-muted-foreground">
              {photos.length} fotos | Max 12 (Plano Pro)
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Adicionar
        </button>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-secondary/50"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="flex h-full w-full items-center justify-center"
            >
              <ImageIcon className="h-12 w-12 text-muted-foreground/30" />
            </button>
            {/* Overlay controls */}
            <div className="absolute inset-0 flex items-start justify-between bg-black/0 p-2 opacity-0 transition-opacity group-hover:bg-black/40 group-hover:opacity-100">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-card/80 text-muted-foreground">
                <GripVertical className="h-4 w-4" />
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(photo.id);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/80 text-destructive-foreground"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="absolute bottom-2 left-2 rounded-md bg-card/80 px-2 py-0.5 text-xs text-muted-foreground">
              {index + 1}
            </div>
          </div>
        ))}
      </div>

      {photos.length === 0 && (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border py-16">
          <ImageIcon className="h-16 w-16 text-muted-foreground/30" />
          <div className="flex flex-col items-center gap-1">
            <p className="text-sm font-medium text-foreground">
              Nenhuma foto ainda
            </p>
            <p className="text-xs text-muted-foreground">
              Adicione fotos para compor seu perfil de atleta
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            <Plus className="h-4 w-4" />
            Adicionar Foto
          </button>
        </div>
      )}

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setSelectedIndex(null)}
          onKeyDown={(e) => e.key === "Escape" && setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex h-[60vh] w-[60vh] items-center justify-center rounded-xl bg-secondary">
            <ImageIcon className="h-24 w-24 text-muted-foreground/30" />
          </div>
        </div>
      )}
    </div>
  );
}
