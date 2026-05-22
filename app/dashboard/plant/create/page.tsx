"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  ChevronDown,
  Save,
} from "lucide-react";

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

function StyledTextarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className="w-full min-h-[90px] rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:bg-white placeholder:text-gray-300"
      style={
        {
          "--tw-ring-color": PRIMARY,
        } as React.CSSProperties
      }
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
        className="w-full h-10 rounded-lg border border-gray-200 bg-gray-50 text-sm px-3 pr-8 appearance-none focus:outline-none focus:ring-1 focus:bg-white text-gray-700"
        style={
          {
            "--tw-ring-color": PRIMARY,
          } as React.CSSProperties
        }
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

      <h3 className="text-sm font-bold text-gray-800">
        {title}
      </h3>
    </div>
  );
}

// ─── Default Form ─────────────────────────────────────────────────────────────

const defaultForm = {
  code: "",
  name: "",
  companyId: "",
  shortName: "",
  address1: "",
  address2: "",
  stateId: "",
  countryId: "",
  pincode: "",
  billingAddress1: "",
  billingAddress2: "",
  gstin: "",
  description: "",
  bStateId: "",
  bCountryId: "",
  bPincode: "",
  suppAccountId: "",
  custAccountId: "",
  city: "",
  bCity: "",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CreatePlantPage() {
  const router = useRouter();

  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);

  const set =
    (field: keyof typeof defaultForm) =>
    (
      e:
        | React.ChangeEvent<HTMLInputElement>
        | React.ChangeEvent<HTMLTextAreaElement>
        | React.ChangeEvent<HTMLSelectElement>
    ) =>
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

  const handleSave = async () => {
    setLoading(true);

    // TODO: API call

    await new Promise((r) => setTimeout(r, 1000));

    setLoading(false);

    router.push("/dashboard/plant");
  };

  return (
    <div className="space-y-2">
      {/* Header */}

      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/plant"
          className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft
            size={16}
            className="text-gray-500"
          />
        </Link>

        <h1 className="text-xl font-bold text-gray-900 tracking-tight">
          Add Plant
        </h1>
      </div>

      {/* Basic Details */}

      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-5">
          <SectionTitle
            step={1}
            title="Plant Details"
          />

          <div className="grid grid-cols-4 gap-5">
            <FormField label="Code" required>
              <StyledInput
                placeholder="Enter code"
                value={form.code}
                onChange={set("code")}
              />
            </FormField>

            <FormField label="Name" required>
              <StyledInput
                placeholder="Enter name"
                value={form.name}
                onChange={set("name")}
              />
            </FormField>

            <FormField label="Short Name">
              <StyledInput
                placeholder="Enter short name"
                value={form.shortName}
                onChange={set("shortName")}
              />
            </FormField>

            <FormField label="Company" required>
              <StyledSelect
                value={form.companyId}
                onChange={set("companyId")}
              >
                <option value="">
                  Select company
                </option>
                <option value="1">
                  Varun Procon
                </option>
                <option value="2">
                  GSPC
                </option>
              </StyledSelect>
            </FormField>

            <FormField label="GSTIN">
              <StyledInput
                placeholder="Enter GSTIN"
                value={form.gstin}
                onChange={set("gstin")}
              />
            </FormField>

          </div>
        </CardContent>
      </Card>

      {/* Address */}

      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-5">
          <SectionTitle
            step={2}
            title="Plant Address "
          />

          <div className="grid grid-cols-4 gap-5">
            <FormField label="Address 1">
              <StyledInput
                placeholder="Enter address line 1"
                value={form.address1}
                onChange={set("address1")}
              />
            </FormField>

            <FormField label="Address 2">
              <StyledInput
                placeholder="Enter address line 2"
                value={form.address2}
                onChange={set("address2")}
              />
            </FormField>

            <FormField label="City">
              <StyledInput
                placeholder="Enter city"
                value={form.city}
                onChange={set("city")}
              />
            </FormField>

            <FormField label="Pincode">
              <StyledInput
                placeholder="Enter pincode"
                value={form.pincode}
                onChange={set("pincode")}
              />
            </FormField>

            <FormField label="State">
              <StyledSelect
                value={form.stateId}
                onChange={set("stateId")}
              >
                <option value="">
                  Select state
                </option>
                <option value="1">
                  Gujarat
                </option>
              </StyledSelect>
            </FormField>

            <FormField label="Country">
              <StyledSelect
                value={form.countryId}
                onChange={set("countryId")}
              >
                <option value="">
                  Select country
                </option>
                <option value="1">
                  India
                </option>
              </StyledSelect>
            </FormField>
          </div>
        </CardContent>
      </Card>

      {/* Billing Address */}

      <Card className="border border-gray-100 shadow-sm">
        <CardContent className="p-5">
          <SectionTitle
            step={3}
            title="Billing Address"
          />

          <div className="grid grid-cols-4 gap-5">
            <FormField label="Billing Address 1">
              <StyledInput
                placeholder="Enter billing address 1"
                value={form.billingAddress1}
                onChange={set("billingAddress1")}
              />
            </FormField>

            <FormField label="Billing Address 2">
              <StyledInput
                placeholder="Enter billing address 2"
                value={form.billingAddress2}
                onChange={set("billingAddress2")}
              />
            </FormField>

            <FormField label="Billing City">
              <StyledInput
                placeholder="Enter billing city"
                value={form.bCity}
                onChange={set("bCity")}
              />
            </FormField>

            <FormField label="Billing Pincode">
              <StyledInput
                placeholder="Enter billing pincode"
                value={form.bPincode}
                onChange={set("bPincode")}
              />
            </FormField>

            <FormField label="Billing State">
              <StyledSelect
                value={form.bStateId}
                onChange={set("bStateId")}
              >
                <option value="">
                  Select billing state
                </option>
                <option value="1">
                  Gujarat
                </option>
              </StyledSelect>
            </FormField>

            <FormField label="Billing Country">
              <StyledSelect
                value={form.bCountryId}
                onChange={set("bCountryId")}
              >
                <option value="">
                  Select billing country
                </option>
                <option value="1">
                  India
                </option>
              </StyledSelect>
            </FormField>
          </div>
        </CardContent>
      </Card>

   
      {/* Actions */}

      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          variant="outline"
          className="h-10 px-6 text-sm font-medium text-gray-600"
          asChild
        >
          <Link href="/dashboard/plant">
            Cancel
          </Link>
        </Button>

        <Button
          className="h-10 px-7 gap-2 text-sm font-semibold text-white"
          style={{
            backgroundColor: PRIMARY,
            boxShadow:
              "0 4px 14px rgba(194,29,46,0.3)",
          }}
          onClick={handleSave}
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

              Saving...
            </span>
          ) : (
            <>
              <Save size={15} />
              Save Plant
            </>
          )}
        </Button>
      </div>
    </div>
  );
}