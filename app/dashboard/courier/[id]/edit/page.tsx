"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, Save } from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockCouriers = [
  { id: 1, courierName: "DTDC", courierDocketNo: "DTDC123456", courierDate: "2025-05-01" },
  { id: 2, courierName: "Blue Dart", courierDocketNo: "BD789012", courierDate: "2025-05-03" },
  { id: 3, courierName: "FedEx", courierDocketNo: "FDX998877", courierDate: "2025-05-08" },
  { id: 4, courierName: "Speed Post", courierDocketNo: "SP334455", courierDate: "2025-05-10" },
  { id: 5, courierName: "DHL", courierDocketNo: "DHL556677", courierDate: "2025-05-12" },
];

// ─── Reusable Components ──────────────────────────────────────────────────────

function FormField({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-semibold text-gray-600">
        {label}
        {required && <span style={{ color: PRIMARY }}> *</span>}
      </Label>
      {children}
      {hint && (
        <p className="text-[10px]" style={{ color: LGRAY }}>
          {hint}
        </p>
      )}
    </div>
  );
}

function StyledInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const isDate = props.type === "date";

  return (
    <Input
      {...props}
      className={`h-10 rounded-lg border-gray-200 bg-gray-50 text-sm focus:bg-white focus-visible:ring-1 disabled:opacity-60 disabled:cursor-not-allowed
      ${
        isDate
          ? props.value
            ? "text-gray-700"
            : "text-gray-400"
          : "placeholder:text-gray-400 text-gray-700"
      }`}
      style={{ "--tw-ring-color": PRIMARY } as React.CSSProperties}
    />
  );
}

function StyledSelect({
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className="w-full h-10 rounded-lg border border-gray-200 bg-gray-50 text-sm px-3 pr-8 appearance-none focus:outline-none focus:ring-1 focus:bg-white text-gray-700 disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ "--tw-ring-color": PRIMARY } as React.CSSProperties}
      >
        {children}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      />
    </div>
  );
}

function SectionTitle({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-2 pb-3 border-b border-gray-100">
      <div
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold text-white shrink-0"
        style={{ backgroundColor: PRIMARY }}
      >
        {step}
      </div>
      <h3 className="text-sm font-bold text-gray-800">{title}</h3>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function EditCourierPage() {
  const router = useRouter();
  const params = useParams();
  const courierId = Number(params.id);
  const doc = mockCouriers.find((c) => c.id === courierId) ?? mockCouriers[0];

  const [form, setForm] = useState({
    courierName: doc.courierName,
    courierDocketNo: doc.courierDocketNo,
    courierDate: doc.courierDate,
  });

  const [loading, setLoading] = useState(false);

  const set =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async () => {
    setLoading(true);
    // TODO: wire up API call
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    router.push("/dashboard/courier");
  };

  return (
    <div className="space-y-2">

      {/* ── Page Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/courier"
            className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={16} className="text-gray-500" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Edit Courier
          </h1>
        </div>
      </div>

      {/* ── Section 1: Courier Details ── */}
      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-5">
          <SectionTitle step={1} title="Courier Details" />
          <div className="grid grid-cols-3 gap-5">

            <FormField label="Courier Name" required>
              <StyledSelect value={form.courierName} onChange={set("courierName")}>
                <option value="">Select courier…</option>
                <option>DTDC</option>
                <option>Blue Dart</option>
                <option>Speed Post</option>
                <option>FedEx</option>
                <option>Ekart</option>
                <option>DHL</option>
              </StyledSelect>
            </FormField>

            <FormField label="Docket No." required hint="Tracking / AWB number">
              <StyledInput
                placeholder="e.g. DTDC123456"
                value={form.courierDocketNo}
                onChange={set("courierDocketNo")}
              />
            </FormField>

            <FormField label="Courier Date" required>
              <StyledInput
                type="date"
                value={form.courierDate}
                onChange={set("courierDate")}
              />
            </FormField>

          </div>
        </CardContent>
      </Card>

      {/* ── Actions ── */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          variant="outline"
          className="h-10 px-6 text-sm font-medium text-gray-600"
          asChild
        >
          <Link href="/dashboard/courier">Cancel</Link>
        </Button>

        <Button
          className="h-10 px-7 gap-2 text-sm font-semibold text-white"
          style={{
            backgroundColor: PRIMARY,
            boxShadow: "0 4px 14px rgba(194,29,46,0.3)",
          }}
          onClick={handleSave}
          disabled={loading}
          type="button"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Saving…
            </span>
          ) : (
            <>
              <Save size={15} />
              Update Courier
            </>
          )}
        </Button>
      </div>
    </div>
  );
}