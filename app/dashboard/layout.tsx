"use client";

import React from "react"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Palette,
  User,
  Menu,
  Activity,
  Dumbbell,
  Globe,
  Users,
  HelpCircle,
  Settings,
  ChevronLeft,
  Crown,
  X,
} from "lucide-react";
import { useState } from "react";
import { currentAthlete } from "@/lib/mock-data";

const sidebarNav = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Perfil", href: "/dashboard/profile", icon: User },
  { label: "Artes", href: "/dashboard/arts", icon: Palette },
  { label: "Testes Fisicos", href: "/dashboard/tests", icon: Activity },
  { label: "Treinos", href: "/dashboard/training", icon: Dumbbell },
  { label: "Meu Site", href: "/dashboard/site", icon: Globe },
  { label: "Clube", href: "/dashboard/club", icon: Users },
  { label: "Suporte", href: "/dashboard/support", icon: HelpCircle },
  { label: "Configuracoes", href: "/dashboard/settings", icon: Settings },
];

const bottomTabs = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Artes", href: "/dashboard/arts", icon: Palette },
  { label: "Perfil", href: "/dashboard/profile", icon: User },
  { label: "Mais", href: "/dashboard/settings", icon: Menu },
];

function Logo({ collapsed }: { collapsed: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-2">
      <div className="flex items-baseline">
        <span className="text-3xl font-black text-primary leading-none">
          10
        </span>
        {!collapsed && (
          <div className="flex flex-col ml-1 leading-none">
            <span className="text-[10px] font-bold tracking-widest text-foreground">
              APP
            </span>
            <span className="text-[10px] font-bold tracking-widest text-foreground">
              FOOTBALL
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - desktop always visible, mobile as overlay */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-card transition-all duration-300 lg:relative",
          collapsed ? "lg:w-[72px]" : "lg:w-64",
          sidebarOpen
            ? "w-64 translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Sidebar header */}
        <div className="flex h-16 items-center justify-between px-4">
          <Logo collapsed={collapsed} />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-muted-foreground hover:text-foreground lg:hidden"
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden text-muted-foreground hover:text-foreground lg:block"
            aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform",
                collapsed && "rotate-180"
              )}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-1">
            {sidebarNav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                      collapsed && "justify-center px-0"
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar footer - plan badge */}
        <div className="border-t border-border p-4">
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
                <Crown className="h-4 w-4 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-foreground">
                  Plano {currentAthlete.plan.toUpperCase()}
                </span>
                <Link
                  href="/dashboard/settings/subscription"
                  className="text-xs text-primary hover:underline"
                >
                  Gerenciar plano
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <Crown className="h-5 w-5 text-primary" />
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Abrir menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          <Logo collapsed={false} />
          <Link href="/dashboard/profile">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
              {currentAthlete.name.charAt(0)}
            </div>
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <div className="mx-auto max-w-6xl p-4 lg:p-8">{children}</div>
        </main>

        {/* Mobile bottom tabs */}
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card lg:hidden">
          <div className="flex items-center justify-around py-2">
            {bottomTabs.map((tab) => {
              const Icon = tab.icon;
              const active = isActive(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 px-3 py-1 text-xs",
                    active ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
