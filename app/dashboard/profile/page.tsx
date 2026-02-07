"use client";

import Link from "next/link";
import { currentAthlete } from "@/lib/mock-data";
import {
  Edit,
  MapPin,
  Calendar,
  Ruler,
  Weight,
  Trophy,
  Instagram,
  Images,
  PenTool,
  ChevronRight,
} from "lucide-react";

export default function ProfilePage() {
  const athlete = currentAthlete;

  return (
    <div className="flex flex-col gap-6">
      {/* Profile header */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-card">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-primary/30 to-accent/20 lg:h-40" />

        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="-mt-12 flex items-end justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-card bg-primary/20 text-3xl font-bold text-primary">
              {athlete.name.charAt(0)}
            </div>
            <Link
              href="/dashboard/profile/edit"
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Edit className="h-4 w-4" />
              Editar Perfil
            </Link>
          </div>

          {/* Name and info */}
          <div className="mt-4 flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-foreground">
              {athlete.name}
            </h1>
            <p className="text-sm text-primary">
              {athlete.position} | {athlete.currentClub}
            </p>
            <p className="mt-2 max-w-lg text-sm text-muted-foreground">
              {athlete.bio}
            </p>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            icon: Calendar,
            label: "Idade",
            value: `${athlete.age} anos`,
          },
          {
            icon: MapPin,
            label: "Cidade",
            value: `${athlete.city}, ${athlete.state}`,
          },
          {
            icon: Ruler,
            label: "Altura",
            value: `${athlete.height} cm`,
          },
          {
            icon: Weight,
            label: "Peso",
            value: `${athlete.weight} kg`,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {item.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Details */}
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground">
            Informacoes do Atleta
          </h3>
          <div className="flex flex-col gap-2">
            {[
              { label: "Nacionalidade", value: athlete.nationality },
              { label: "Pe Preferido", value: athlete.preferredFoot },
              { label: "Data de Nascimento", value: new Date(athlete.birthDate).toLocaleDateString("pt-BR") },
              { label: "Clube Atual", value: athlete.currentClub },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-border py-2 last:border-0"
              >
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground">
            Redes Sociais
          </h3>
          <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
            <Instagram className="h-5 w-5 text-primary" />
            <span className="text-sm text-foreground">{athlete.instagram}</span>
          </div>

          <h3 className="mt-4 text-lg font-semibold text-foreground">
            Score de Scout
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
              <Trophy className="h-8 w-8 text-accent" />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-foreground">
                {athlete.scoutScore}%
              </span>
              <span className="text-sm text-accent">Talento Detectado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Link
          href="/dashboard/profile/gallery"
          className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Images className="h-5 w-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Galeria de Fotos
              </span>
              <span className="text-xs text-muted-foreground">
                {athlete.gallery.length} fotos
              </span>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </Link>

        <Link
          href="/dashboard/profile/signature"
          className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <PenTool className="h-5 w-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Assinatura Digital
              </span>
              <span className="text-xs text-muted-foreground">
                {athlete.signature ? "Configurada" : "Nao configurada"}
              </span>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
