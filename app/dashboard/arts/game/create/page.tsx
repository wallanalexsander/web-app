"use client";

import React from "react"

import { useState } from "react";
import Link from "next/link";
import { currentAthlete, artTemplates } from "@/lib/mock-data";
import {
  ArrowLeft,
  Download,
  Share2,
  Check,
  ChevronRight,
  Palette,
} from "lucide-react";

const templates = artTemplates.filter((t) => t.type === "game");

const colorPresets = [
  { name: "Ouro", primary: "#C8A93E", secondary: "#1a1a1a" },
  { name: "Verde", primary: "#10B981", secondary: "#1a1a1a" },
  { name: "Azul", primary: "#3B82F6", secondary: "#1a1a1a" },
  { name: "Vermelho", primary: "#EF4444", secondary: "#1a1a1a" },
  { name: "Branco", primary: "#FFFFFF", secondary: "#1a1a1a" },
];

export default function CreateGameArtPage() {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]?.id);
  const [colorPreset, setColorPreset] = useState(0);
  const [form, setForm] = useState({
    homeTeam: currentAthlete.currentClub,
    awayTeam: "",
    date: "",
    time: "",
    venue: "",
    championship: "",
    playerNumber: "10",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const colors = colorPresets[colorPreset];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/arts"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Arte de Dia de Jogo
          </h1>
          <p className="text-sm text-muted-foreground">
            Passo {step} de 3
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                s <= step
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {s < step ? <Check className="h-4 w-4" /> : s}
            </div>
            {s < 3 && (
              <div
                className={`h-0.5 flex-1 rounded-full ${
                  s < step ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form / Options */}
        <div className="flex flex-col gap-4">
          {step === 1 && (
            <>
              <h3 className="text-lg font-semibold text-foreground">
                Escolha o Template
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTemplate(t.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors ${
                      selectedTemplate === t.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <div className="flex h-20 w-full items-center justify-center rounded-lg bg-secondary/50">
                      <Palette className="h-8 w-8 text-muted-foreground/30" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {t.name}
                    </span>
                    {t.premium && (
                      <span className="text-xs text-primary">Pro</span>
                    )}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Proximo
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="text-lg font-semibold text-foreground">
                Informacoes do Jogo
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  { name: "homeTeam", label: "Time da Casa", type: "text" },
                  { name: "awayTeam", label: "Adversario", type: "text" },
                  { name: "championship", label: "Campeonato", type: "text" },
                  { name: "date", label: "Data", type: "date" },
                  { name: "time", label: "Horario", type: "time" },
                  { name: "venue", label: "Local", type: "text" },
                  {
                    name: "playerNumber",
                    label: "Numero da Camisa",
                    type: "text",
                  },
                ].map((field) => (
                  <div key={field.name} className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-muted-foreground">
                      {field.label}
                    </label>
                    <input
                      name={field.name}
                      type={field.type}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 rounded-lg border border-border bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Proximo
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3 className="text-lg font-semibold text-foreground">
                Personalizar Cores
              </h3>
              <div className="flex flex-wrap gap-3">
                {colorPresets.map((preset, i) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setColorPreset(i)}
                    className={`flex items-center gap-2 rounded-lg border-2 px-4 py-2 ${
                      colorPreset === i
                        ? "border-primary"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div
                      className="h-5 w-5 rounded-full"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <span className="text-sm text-foreground">
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 rounded-lg border border-border bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Download className="h-4 w-4" />
                  Baixar
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Preview */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-foreground">Preview</h3>
          <div
            className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-xl border border-border"
            style={{ backgroundColor: colors.secondary }}
          >
            {/* Art preview content */}
            <div className="relative flex h-full w-full flex-col items-center justify-between p-8">
              {/* Top accent bar */}
              <div
                className="h-1 w-24 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />

              {/* Main content */}
              <div className="flex flex-col items-center gap-4 text-center">
                <span
                  className="text-xs font-bold uppercase tracking-[0.3em]"
                  style={{ color: colors.primary }}
                >
                  {form.championship || "CAMPEONATO"}
                </span>

                <div className="flex items-center gap-6">
                  {/* Home team */}
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full border-2"
                      style={{ borderColor: colors.primary }}
                    >
                      <span
                        className="text-lg font-bold"
                        style={{ color: colors.primary }}
                      >
                        {form.homeTeam?.charAt(0) || "C"}
                      </span>
                    </div>
                    <span
                      className="max-w-20 truncate text-xs font-semibold"
                      style={{ color: colors.primary }}
                    >
                      {form.homeTeam || "Casa"}
                    </span>
                  </div>

                  <span
                    className="text-2xl font-black"
                    style={{ color: colors.primary }}
                  >
                    VS
                  </span>

                  {/* Away team */}
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full border-2"
                      style={{ borderColor: `${colors.primary}66` }}
                    >
                      <span
                        className="text-lg font-bold"
                        style={{ color: `${colors.primary}99` }}
                      >
                        {form.awayTeam?.charAt(0) || "V"}
                      </span>
                    </div>
                    <span
                      className="max-w-20 truncate text-xs font-semibold"
                      style={{ color: `${colors.primary}99` }}
                    >
                      {form.awayTeam || "Visitante"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <span
                    className="text-sm"
                    style={{ color: `${colors.primary}99` }}
                  >
                    {form.date
                      ? new Date(form.date + "T00:00:00").toLocaleDateString("pt-BR")
                      : "Data"}
                    {form.time ? ` - ${form.time}` : ""}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: `${colors.primary}66` }}
                  >
                    {form.venue || "Local"}
                  </span>
                </div>
              </div>

              {/* Player number badge */}
              <div
                className="flex items-center gap-2 rounded-full px-4 py-1"
                style={{
                  backgroundColor: `${colors.primary}15`,
                  border: `1px solid ${colors.primary}30`,
                }}
              >
                <span
                  className="text-xs font-bold"
                  style={{ color: colors.primary }}
                >
                  #{form.playerNumber} {currentAthlete.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
