"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

import { ArrowLeft, Save } from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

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
// ─── Toggle Switch ────────────────────────────────────────────────────────────

function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 w-full">
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-700">{label}</span>

        {description && (
          <span className="text-[11px]" style={{ color: LGRAY }}>
            {description}
          </span>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        style={{
          backgroundColor: checked ? PRIMARY : "#D1D5DB",
        }}
      >
        <span
          className="pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-200"
          style={{
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

function SectionTitle({
  step,
  title,
}: {
  step: number;
  title: string;
}) {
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

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockCorrespondents = [
  {
    id: 1,
    correspondentCode: "COR-001",
    correspondentName: "Rajesh Mehta",
    isSender: true,
    isReceiver: false,
  },
  {
    id: 2,
    correspondentCode: "COR-002",
    correspondentName: "Priya Nair",
    isSender: true,
    isReceiver: true,
  },
];

// ─── Default Form ─────────────────────────────────────────────────────────────

const defaultForm = {
  correspondentCode: "",
  correspondentName: "",
  isSender: false,
  isReceiver: false,
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function EditCorrespondentPage() {
  const router = useRouter();
  const params = useParams();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState(defaultForm);

  // ─── Load Existing Data ────────────────────────────────────────────────────

  useEffect(() => {
    const existing = mockCorrespondents.find(
      (c) => c.id === Number(params.id)
    );

    if (existing) {
      setForm({
        correspondentCode: existing.correspondentCode,
        correspondentName: existing.correspondentName,
        isSender: existing.isSender,
        isReceiver: existing.isReceiver,
      });
    }
  }, [params.id]);

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const set =
    (
      field: keyof Pick<
        typeof defaultForm,
        "correspondentCode" | "correspondentName"
      >
    ) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

  const setToggle =
    (field: "isSender" | "isReceiver") => (val: boolean) =>
      setForm((prev) => ({
        ...prev,
        [field]: val,
      }));

  const handleUpdate = async () => {
    setLoading(true);

    // TODO: API Call

    await new Promise((r) => setTimeout(r, 1000));

    setLoading(false);

    router.push("/dashboard/correspondent");
  };

  return (
    <div className="space-y-2">
      {/* ── Header ── */}

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/correspondent"
            className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={16} className="text-gray-500" />
          </Link>

          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Edit Correspondent
          </h1>
        </div>
      </div>

      {/* ── Form Section ── */}

      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-5">
          <SectionTitle step={1} title="Correspondent Details" />

          <div className="grid grid-cols-4 gap-5">
            <FormField label="Correspondent Code" required>
              <StyledInput
                placeholder="e.g. COR-010"
                value={form.correspondentCode}
                onChange={set("correspondentCode")}
              />
            </FormField>

            <FormField label="Correspondent Name" required>
              <StyledInput
                placeholder="Enter full name..."
                value={form.correspondentName}
                onChange={set("correspondentName")}
              />
            </FormField>

            {/* Is Sender */}

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-semibold text-gray-600">
                Is Sender
              </Label>

              <div className="min-h-10 flex items-center px-3 rounded-lg border border-gray-200 bg-gray-50">
                <ToggleSwitch
                  checked={form.isSender}
                  onChange={setToggle("isSender")}
                  label={form.isSender ? "Yes" : "No"}
                  description="Can send correspondence"
                />
              </div>
            </div>

            {/* Is Receiver */}

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-semibold text-gray-600">
                Is Receiver
              </Label>

              <div className="min-h-10 flex items-center px-3  rounded-lg border border-gray-200 bg-gray-50">
                <ToggleSwitch
                  checked={form.isReceiver}
                  onChange={setToggle("isReceiver")}
                  label={form.isReceiver ? "Yes" : "No"}
                  description="Can receive correspondence"
                />
              </div>
            </div>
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
          <Link href="/dashboard/correspondent">Cancel</Link>
        </Button>

        <Button
          className="h-10 px-7 gap-2 text-sm font-semibold text-white"
          style={{
            backgroundColor: PRIMARY,
            boxShadow: "0 4px 14px rgba(194,29,46,0.3)",
          }}
          onClick={handleUpdate}
          disabled={loading}
          type="button"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-4 w-4 text-white"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />

                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>

              Updating...
            </span>
          ) : (
            <>
              <Save size={15} />
              Update Correspondent
            </>
          )}
        </Button>
      </div>
    </div>
  );
}