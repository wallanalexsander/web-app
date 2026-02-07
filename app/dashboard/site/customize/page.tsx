"use client";

import { useState } from "react";
import Link from "next/link";
import { athleteSite } from "@/lib/mock-data";
import { ArrowLeft, Save, Layout, Eye, EyeOff } from "lucide-react";

const templates = [
  { id: "modern", name: "Moderno", desc: "Design limpo e arrojado" },
  { id: "classic", name: "Classico", desc: "Layout tradicional" },
  { id: "minimal", name: "Minimal", desc: "Simplicidade e foco" },
];

const colorOptions = [
  { name: "Ouro", value: "#C8A93E" },
  { name: "Verde", value: "#10B981" },
  { name: "Azul", value: "#3B82F6" },
  { name: "Vermelho", value: "#EF4444" },
];

export default function CustomizeSitePage() {
  const [form, setForm] = useState({
    template: athleteSite.template,
    primaryColor: athleteSite.primaryColor,
    showGallery: athleteSite.showGallery,
    showStats: athleteSite.showStats,
    showContact: athleteSite.showContact,
    published: athleteSite.published,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/site"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Personalizar Site
          </h1>
          <p className="text-sm text-muted-foreground">
            Customize a aparencia do seu site
          </p>
        </div>
      </div>

      {/* Template Selection */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Layout className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Template</h3>
        </div>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {templates.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, template: t.id as typeof prev.template }))}
              className={`flex flex-col gap-2 rounded-xl border-2 p-4 text-left transition-colors ${
                form.template === t.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div className="flex h-20 items-center justify-center rounded-lg bg-secondary/50">
                <Layout className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                {t.name}
              </span>
              <span className="text-xs text-muted-foreground">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">
          Cor Principal
        </h3>
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, primaryColor: c.value }))}
              className={`flex items-center gap-2 rounded-lg border-2 px-4 py-2 transition-colors ${
                form.primaryColor === c.value
                  ? "border-primary"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div
                className="h-5 w-5 rounded-full"
                style={{ backgroundColor: c.value }}
              />
              <span className="text-sm text-foreground">{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sections Toggle */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">
          Secoes Visiveis
        </h3>
        <div className="flex flex-col gap-3">
          {[
            { key: "showGallery" as const, label: "Galeria de Fotos" },
            { key: "showStats" as const, label: "Estatisticas e Testes" },
            { key: "showContact" as const, label: "Informacoes de Contato" },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
              }
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 px-4 py-3"
            >
              <span className="text-sm text-foreground">{item.label}</span>
              {form[item.key] ? (
                <Eye className="h-5 w-5 text-accent" />
              ) : (
                <EyeOff className="h-5 w-5 text-muted-foreground" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Publish Toggle */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              Publicar Site
            </span>
            <span className="text-xs text-muted-foreground">
              {form.published
                ? "Seu site esta visivel para todos"
                : "Seu site esta como rascunho"}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm((prev) => ({ ...prev, published: !prev.published }))
            }
            className={`relative h-7 w-12 rounded-full transition-colors ${
              form.published ? "bg-accent" : "bg-border"
            }`}
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-foreground transition-transform ${
                form.published ? "left-[22px]" : "left-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end gap-3">
        <Link
          href="/dashboard/site"
          className="rounded-lg border border-border bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          Cancelar
        </Link>
        <button
          type="button"
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Save className="h-4 w-4" />
          {saved ? "Salvo!" : "Salvar Alteracoes"}
        </button>
      </div>
    </div>
  );
}
