"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { NavItem } from "./NavItem";
import type { RoleId } from "@/lib/types";

export interface SidebarProps {
  role: RoleId;
  collapsed: boolean;
  onToggle: () => void;
}

interface NavSection {
  label: string;
  minRole: RoleId;
  items: { href: string; label: string; icon: React.ReactNode; minRole: RoleId }[];
}

const IconTicket = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 000-4V6z" />
  </svg>
);
const IconDashboard = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M2 10a8 8 0 1116 0A8 8 0 012 10z" />
    <path fillRule="evenodd" d="M10 3a7 7 0 100 14A7 7 0 0010 3zm0 1a6 6 0 110 12A6 6 0 0110 4z" clipRule="evenodd" />
  </svg>
);
const IconBook = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
  </svg>
);
const IconUsers = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
  </svg>
);
const IconPackage = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M3 4a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V4zm8 1H9v2H7v2h2v2h2V9h2V7h-2V5z" clipRule="evenodd" />
  </svg>
);
const IconChart = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
  </svg>
);
const IconShield = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);
const IconCog = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
  </svg>
);
const IconTable = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M5 4a3 3 0 00-3 3v6a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H5zm-1 9v-1h5v2H5a1 1 0 01-1-1zm7 1h4a1 1 0 001-1v-1h-5v2zm0-4h5V8h-5v2zM9 8H4v2h5V8z" clipRule="evenodd" />
  </svg>
);
const IconSetup = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm2 0v10h10V5H5zm2 2h6v2H7V7zm0 4h6v2H7v-2z" clipRule="evenodd" />
  </svg>
);
const IconImport = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const NAV_SECTIONS: NavSection[] = [
  {
    label: "Main",
    minRole: 1,
    items: [
      { href: "/dashboard", label: "Dashboard", icon: <IconDashboard />, minRole: 1 },
      { href: "/tickets", label: "IT Tickets", icon: <IconTicket />, minRole: 1 },
      { href: "/kb", label: "Knowledge Base", icon: <IconBook />, minRole: 1 },
    ],
  },
  {
    label: "HR & IT",
    minRole: 2,
    items: [
      { href: "/onboarding", label: "Onboarding", icon: <IconUsers />, minRole: 2 },
      { href: "/offboarding", label: "Offboarding", icon: <IconUsers />, minRole: 2 },
      { href: "/assets", label: "Assets", icon: <IconPackage />, minRole: 2 },
    ],
  },
  {
    label: "Reports",
    minRole: 3,
    items: [
      { href: "/sla", label: "SLA Reports", icon: <IconChart />, minRole: 3 },
    ],
  },
  {
    label: "IT Admin",
    minRole: 4,
    items: [
      { href: "/governance", label: "Governance", icon: <IconShield />, minRole: 4 },
      { href: "/admin", label: "System Admin", icon: <IconCog />, minRole: 5 },
      { href: "/admin/lookups", label: "Lookup Tables", icon: <IconTable />, minRole: 5 },
      { href: "/admin/setup", label: "Company Setup", icon: <IconSetup />, minRole: 5 },
      { href: "/admin/data", label: "Data Management", icon: <IconImport />, minRole: 5 },
    ],
  },
];

export function Sidebar({ role, collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      style={{ backgroundColor: "var(--color-sidebar-bg)", zIndex: "var(--z-sticky)" }}
      className={`flex flex-col h-full transition-all duration-200 ${collapsed ? "w-16" : "w-60"}`}
    >
      {/* Logo / brand */}
      <div className="flex items-center h-16 px-[var(--space-3)] border-b border-white/10">
        {!collapsed && (
          <span className="text-[var(--text-lg)] font-[var(--font-weight-bold)] text-white tracking-tight">
            IGEMS
          </span>
        )}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`${collapsed ? "mx-auto" : "ml-auto"} p-1 text-[var(--color-sidebar-muted)] hover:text-[var(--color-sidebar-fg)] rounded focus-visible:outline-2 focus-visible:outline-[var(--color-focus-ring)]`}
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            {collapsed ? (
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            )}
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Primary" className="flex-1 overflow-y-auto py-[var(--space-4)] px-[var(--space-2)]">
        {NAV_SECTIONS.filter((s) => role >= s.minRole).map((section) => {
          const visibleItems = section.items.filter((item) => role >= item.minRole);
          if (visibleItems.length === 0) return null;
          return (
            <div key={section.label} className="mb-[var(--space-6)]" aria-label={section.label}>
              {!collapsed && (
                <p className="px-[var(--space-3)] mb-[var(--space-2)] text-[var(--text-xs)] font-[var(--font-weight-medium)] uppercase tracking-wider text-[var(--color-sidebar-muted)]">
                  {section.label}
                </p>
              )}
              <div className="flex flex-col gap-[var(--space-1)]">
                {visibleItems.map((item) => (
                  <NavItem
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    icon={item.icon}
                    active={pathname === item.href || pathname.startsWith(item.href + "/")}
                    collapsed={collapsed}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
