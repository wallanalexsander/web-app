"use client";

import React from "react"

import { useState } from "react";
import Link from "next/link";
import { currentAthlete } from "@/lib/mock-data";
import { ArrowLeft, Save, Camera } from "lucide-react";

export default function EditProfilePage() {
  const [form, setForm] = useState({
    name: currentAthlete.name,
    email: currentAthlete.email,
    phone: currentAthlete.phone,
    bio: currentAthlete.bio,
    position: currentAthlete.position,
    preferredFoot: currentAthlete.preferredFoot,
    height: currentAthlete.height.toString(),
    weight: currentAthlete.weight.toString(),
    city: currentAthlete.city,
    state: currentAthlete.state,
    instagram: currentAthlete.instagram,
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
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
          href="/dashboard/profile"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Editar Perfil</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20 text-2xl font-bold text-primary">
              {form.name.charAt(0)}
            </div>
            <button
              type="button"
              className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">
              Foto de Perfil
            </span>
            <span className="text-xs text-muted-foreground">
              JPG, PNG. Max 5MB
            </span>
          </div>
        </div>

        {/* Fields */}
        <div className="grid gap-4 lg:grid-cols-2">
          <FieldGroup label="Nome Completo">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Email">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Telefone">
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Posicao">
            <select
              name="position"
              value={form.position}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            >
              {[
                "Goleiro",
                "Zagueiro",
                "Lateral Direito",
                "Lateral Esquerdo",
                "Volante",
                "Meio-Campista",
                "Meia-Atacante",
                "Ponta Direita",
                "Ponta Esquerda",
                "Centroavante",
              ].map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </FieldGroup>

          <FieldGroup label="Pe Preferido">
            <select
              name="preferredFoot"
              value={form.preferredFoot}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            >
              <option value="Direito">Direito</option>
              <option value="Esquerdo">Esquerdo</option>
              <option value="Ambidestro">Ambidestro</option>
            </select>
          </FieldGroup>

          <FieldGroup label="Altura (cm)">
            <input
              name="height"
              type="number"
              value={form.height}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Peso (kg)">
            <input
              name="weight"
              type="number"
              value={form.weight}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Instagram">
            <input
              name="instagram"
              value={form.instagram}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Cidade">
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>

          <FieldGroup label="Estado">
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
          </FieldGroup>
        </div>

        <FieldGroup label="Biografia">
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          />
        </FieldGroup>

        <div className="flex justify-end gap-3">
          <Link
            href="/dashboard/profile"
            className="rounded-lg border border-border bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Save className="h-4 w-4" />
            {saved ? "Salvo!" : "Salvar Alteracoes"}
          </button>
        </div>
      </form>
    </div>
  );
}

function FieldGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}
