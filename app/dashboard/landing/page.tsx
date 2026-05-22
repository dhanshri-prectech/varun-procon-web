"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FileInput,
  Send,
  Truck,
  BarChart3,
  ArrowRight,
  FileText,
} from "lucide-react";

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

const quickLinks = [
  {
    label: "Inward Documents",
    desc: "View and record received documents",
    href: "/dashboard/inward",
    icon: <FileInput size={20} />,
    iconBg: "#FEE2E2",
    iconColor: PRIMARY,
  },
  {
    label: "Outward Documents",
    desc: "Manage dispatched correspondence",
    href: "/dashboard/outward",
    icon: <Send size={20} />,
    iconBg: "#EEF2FF",
    iconColor: "#3B6EF5",
  },
  {
    label: "Courier",
    desc: "Track shipments and deliveries",
    href: "/dashboard/courier",
    icon: <Truck size={20} />,
    iconBg: "#DCFCE7",
    iconColor: "#16A34A",
  },
  {
    label: "Reports & Analytics",
    desc: "View consolidated document reports",
    href: "/dashboard/reports",
    icon: <BarChart3 size={20} />,
    iconBg: "#EDE9FE",
    iconColor: "#7C3AED",
  },
];

export default function DashboardPage() {
  // Greeting based on time
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="min-h-[calc(100vh-100px)] flex flex-col">
      {/* ── Main welcome area ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6  text-center">

        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/varun-procon-logo2.png"
            alt="Varun Procon"
            width={180}
            height={72}
            className="mx-auto"
          />
        </div>

        {/* Greeting */}
        <p className="text-sm font-medium mb-2 flex flex-col" style={{ color: LGRAY }}>
          {greeting} 🙏
          <span>Namaste</span>
        </p>

        {/* Main headline */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-3">
          Welcome to the
        </h1>
        <h2
          className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-5"
          style={{ color: PRIMARY }}
        >
          Correspondence Management System
        </h2>

        {/* Subtitle */}
        <p className="text-base text-gray-400 max-w-md leading-relaxed mb-10">
          Manage your inward and outward documents, track couriers, and generate
          reports — all in one place.
        </p>

        {/* Quick access cards */}
        {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl mb-10">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center gap-2.5 p-4 bg-white rounded-2xl border border-gray-100  hover:shadow-md hover:-translate-y-1 transition-all duration-200 text-center"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: item.iconBg }}
              >
                <span style={{ color: item.iconColor }}>{item.icon}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800 leading-tight">
                  {item.label}
                </p>
                <p
                  className="text-[10px] mt-0.5 leading-snug"
                  style={{ color: LGRAY }}
                >
                  {item.desc}
                </p>
              </div>
            </Link>
          ))}
        </div> */}

        {/* CTA */}
        {/* <Button
          asChild
          className="h-10 px-6 gap-2 text-sm font-semibold text-white"
          style={{ backgroundColor: PRIMARY, boxShadow: "0 4px 14px rgba(194,29,46,0.25)" }}
        >
          <Link href="/dashboard/inward">
            Get Started <ArrowRight size={15} />
          </Link>
        </Button> */}
      </div>

      {/* ── Footer ── */}
     <div className="pb-6 flex justify-center">
             <div className="flex items-center gap-2 text-sm text-gray-600">
               <span>© {new Date().getFullYear()} Made in</span>
     
               <Image
                 src="/india-flag-icon.png"
                 alt="India Flag"
                 width={18}
                 height={18}
                 className="object-contain"
               />
     
               <span>by</span>
     
               <Image
                 src="/image-logo.png"
                 alt="Prectech"
                 width={85}
                 height={24}
                 className="object-contain"
               />
             </div>
           </div>
    </div>
  );
}
