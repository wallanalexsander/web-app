"use client";

import React from "react"

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

const fields = [
  { name: "date", label: "Data do Teste", type: "date" },
  { name: "speed10m", label: "Velocidade 10m (s)", type: "number", step: "0.01" },
  { name: "speed30m", label: "Velocidade 30m (s)", type: "number", step: "0.01" },
  { name: "agility", label: "Agilidade (s)", type: "number", step: "0.1" },
  { name: "jumpHeight", label: "Salto Vertical (cm)", type: "number" },
  { name: "stamina", label: "Resistencia (0-100)", type: "number" },
  { name: "strength", label: "Forca (0-100)", type: "number" },
  { name: "flexibility", label: "Flexibilidade (0-100)", type: "number" },
];

export default function NewTestPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/tests"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Novo Teste Fisico
          </h1>
          <p className="text-sm text-muted-foreground">
            Registre os resultados do teste
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-border bg-card p-6"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name} className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-muted-foreground">
                {field.label}
              </label>
              <input
                name={field.name}
                type={field.type}
                step={field.step}
                value={form[field.name] || ""}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                required
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Link
            href="/dashboard/tests"
            className="rounded-lg border border-border bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Save className="h-4 w-4" />
            {saved ? "Salvo!" : "Registrar Teste"}
          </button>
        </div>
      </form>
    </div>
  );
}
