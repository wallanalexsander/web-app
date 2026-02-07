"use client";

import Link from "next/link";
import { athleteSite, currentAthlete } from "@/lib/mock-data";
import {
  Globe,
  Eye,
  ExternalLink,
  Settings,
  Copy,
  Check,
  BarChart3,
} from "lucide-react";
import { useState } from "react";

export default function SitePage() {
  const [copied, setCopied] = useState(false);
  const siteUrl = `https://10appfootball.online/atleta/${athleteSite.slug}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(siteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meu Site</h1>
          <p className="text-sm text-muted-foreground">
            Seu site pessoal de atleta
          </p>
        </div>
        <Link
          href="/dashboard/site/customize"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Settings className="h-4 w-4" />
          Personalizar
        </Link>
      </div>

      {/* Status card */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Globe className="h-6 w-6 text-accent" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">
                Status do Site
              </span>
              <span
                className={`text-xs font-medium ${
                  athleteSite.published ? "text-accent" : "text-muted-foreground"
                }`}
              >
                {athleteSite.published ? "Publicado" : "Rascunho"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1">
              <Eye className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">
                {athleteSite.views.toLocaleString("pt-BR")}
              </span>
              <span className="text-xs text-muted-foreground">visitas</span>
            </div>
          </div>
        </div>

        {/* URL */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 truncate text-sm text-foreground">
              {siteUrl}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {copied ? (
              <Check className="h-4 w-4 text-accent" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
          <a
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Site Preview */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">
          Preview do Site
        </h3>
        <div className="overflow-hidden rounded-xl border border-border bg-background">
          {/* Mock site preview */}
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-destructive" />
              <div className="h-2 w-2 rounded-full bg-primary" />
              <div className="h-2 w-2 rounded-full bg-accent" />
              <div className="ml-4 flex-1 rounded-full bg-secondary px-3 py-1">
                <span className="text-xs text-muted-foreground">{siteUrl}</span>
              </div>
            </div>
          </div>
          <div className="p-8">
            {/* Hero */}
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/20 text-3xl font-bold text-primary">
                {currentAthlete.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-foreground">
                {currentAthlete.name}
              </h2>
              <p className="text-sm text-primary">
                {currentAthlete.position} | {currentAthlete.currentClub}
              </p>
              <p className="max-w-md text-sm text-muted-foreground">
                {currentAthlete.bio}
              </p>
            </div>

            {/* Stats section */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { label: "Idade", value: `${currentAthlete.age}` },
                { label: "Altura", value: `${currentAthlete.height}cm` },
                { label: "Score", value: `${currentAthlete.scoutScore}%` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-1 rounded-lg bg-secondary/50 p-3"
                >
                  <span className="text-lg font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            Estatisticas
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[
            { label: "Visitas Hoje", value: "32" },
            { label: "Visitas na Semana", value: "187" },
            { label: "Visitas no Mes", value: "1.243" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 rounded-lg bg-secondary/50 p-4"
            >
              <span className="text-2xl font-bold text-foreground">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
