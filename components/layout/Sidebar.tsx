"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileInput,
  Send,
  BarChart3,
  Truck,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Home,
  User,
  Building2,
  Folder,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
}

// ─── Nav config ───────────────────────────────────────────────────────────────

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard size={18} />,
  },
  {
    label: "Inward Documents",
    href: "/dashboard/inward",
    icon: <FileInput size={18} />,
  },
  {
    label: "Outward Documents",
    href: "/dashboard/outward",
    icon: <Send size={18} />,
  },
  { label: "Courier", href: "/dashboard/courier", icon: <Truck size={18} /> },
  {
    label: "Correspondent",
    href: "/dashboard/correspondent",
    icon: <User size={18} />,
  },
  {
    label: "Company",
    href: "/dashboard/company",
    icon: <Building2 size={18} />,
  },
  { label: "Plant", href: "/dashboard/plant", icon: <Folder size={18} /> },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: <BarChart3 size={18} />,
  },
];

const currentUser = { name: "Kapil Shah", role: "Admin", initials: "KS" };

// ─── Tooltip wrapper (shows label on hover when collapsed) ───────────────────

function NavTooltip({
  label,
  collapsed,
  children,
}: {
  label: string;
  collapsed: boolean;
  children: React.ReactNode;
}) {
  if (!collapsed) return <>{children}</>;
  return (
    <div className="relative group/tip">
      {children}
      <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 pointer-events-none">
        <div className="opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 bg-gray-900 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
          {label}
          {/* arrow */}
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
        </div>
      </div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Sidebar() {
  const pathname = usePathname();
  // collapsed state — start expanded
  const [collapsed, setCollapsed] = React.useState(false);

  const sidebarW = collapsed ? "w-[64px]" : "w-[240px]";

  // Push main content left/right as sidebar collapses
  React.useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;
    main.style.marginLeft = collapsed ? "64px" : "240px";
  }, [collapsed]);

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 h-screen bg-white border-r border-gray-200 flex flex-col z-40 select-none transition-all duration-300 ease-in-out",
        sidebarW,
      )}
    >
      {/* ── Brand ── */}
      <div
        className={cn(
          "h-[70px] border-b border-gray-200 flex items-center justify-between overflow-hidden transition-all duration-300",
          collapsed ? "px-3 justify-center" : "px-4",
        )}
      >
        <Link href="/dashboard" className="flex items-center shrink-0">
          {collapsed ? (
            <Image
              src="/favicon.png"
              alt="Varun Procon"
              width={50}
              height={20}
            />
          ) : (
            <div className="flex">
              <Image
                src="/favicon.png"
                alt="Varun Procon"
                width={50}
              height={20}
              />
              <p className="text-[20px] text-gray-600 font-bold text-center">
                Varun Procon
              </p>
            </div>
          )}
        </Link>
        {/* <button
            onClick={() => setCollapsed((c) => !c)}
           className="cursor-pointer"
          >
            {collapsed
              ? <PanelLeftOpen size={20} className="text-gray-600 shrink-0" />
              : <PanelLeftClose size={20} className="text-gray-600 shrink-0" />
            }
           
          </button> */}
      </div>

      {/* ── Nav ── */}
      <nav
        className={cn(
          "flex-1 overflow-y-auto py-4 overflow-x-hidden transition-all duration-300",
          collapsed ? "px-2" : "px-3",
        )}
      >
        <ul className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <NavTooltip label={item.label} collapsed={collapsed}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl text-sm font-medium transition-all duration-150 group overflow-hidden",
                      collapsed
                        ? "px-0 py-2.5 justify-center w-full"
                        : "px-3 py-2.5 justify-between",
                      isActive
                        ? "text-white"
                        : "text-gray-600 hover:text-gray-900 hover:bg-[#AAAAAD]/25",
                    )}
                    style={
                      isActive
                        ? {
                            backgroundColor: "#C21D2E",
                            boxShadow: "0 2px 10px rgba(194,29,46,0.25)",
                          }
                        : {}
                    }
                  >
                    <span
                      className={cn(
                        "flex items-center gap-2.5 shrink-0",
                        collapsed && "justify-center w-full",
                      )}
                    >
                      <span
                        className={cn(
                          "transition-colors shrink-0",
                          isActive
                            ? "text-white"
                            : "text-gray-600 group-hover:text-gray-600",
                        )}
                      >
                        {item.icon}
                      </span>
                      {/* Label — hidden when collapsed */}
                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </span>

                    {/* Badge */}
                    {!collapsed && item.badge !== undefined && (
                      <span
                        className={cn(
                          "text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 shrink-0",
                          isActive
                            ? "bg-white/25 text-white"
                            : "bg-red-500 text-white",
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </NavTooltip>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Bottom: Settings + Collapse toggle ── */}
      <div
        className={cn(
          "border-t border-gray-100 py-3 overflow-hidden transition-all duration-300",
          collapsed ? "px-2" : "px-3",
        )}
      >
        <Link
          href="/dashboard/landing"
          className={cn(
            "flex items-center gap-2.5 rounded-xl text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-[#AAAAAD]/25 transition-colors mb-1",
            collapsed ? "px-0 py-2.5 justify-center" : "px-3 py-2",
          )}
        >
          <Home size={17} className="text-gray-600 shrink-0" />
          {!collapsed && <span>Home</span>}
        </Link>
        {/* Settings */}
        <NavTooltip label="Settings" collapsed={collapsed}>
          <Link
            href="/dashboard/settings"
            className={cn(
              "flex items-center gap-2.5 rounded-xl text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-[#AAAAAD]/25 transition-colors mb-1",
              collapsed ? "px-0 py-2.5 justify-center" : "px-3 py-2",
            )}
          >
            <Settings size={17} className="text-gray-600 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </Link>
        </NavTooltip>

        {/* Collapse / Expand toggle */}
        <NavTooltip
          label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          collapsed={collapsed}
        >
          <button
            onClick={() => setCollapsed((c) => !c)}
            className={cn(
              "w-full flex items-center gap-2.5 rounded-xl text-sm font-medium cursor-pointer text-gray-600 hover:text-gray-900 hover:bg-[#AAAAAD]/25 transition-colors",
              collapsed ? "px-0 py-2.5 justify-center" : "px-3 py-2",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen size={17} className="text-gray-600 shrink-0" />
            ) : (
              <PanelLeftClose size={17} className="text-gray-600 shrink-0" />
            )}
            {!collapsed && <span>Collapse</span>}
          </button>
        </NavTooltip>
      </div>

      {/* ── User footer ── */}
      <div
        className={cn(
          "border-t border-gray-100 py-4 flex items-center overflow-hidden transition-all duration-300",
          collapsed ? "px-2 justify-center" : "px-4 justify-between",
        )}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ backgroundColor: "#C21D2E" }}
          >
            {currentUser.initials}
          </div>
          {!collapsed && (
            <div className="leading-tight overflow-hidden">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {currentUser.name}
              </p>
              <p className="text-[11px] text-gray-400">{currentUser.role}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
