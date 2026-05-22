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
  FileInput,
  ChevronDown,
  Upload,
  FileText,
  X,
  Save,
  RotateCcw,
} from "lucide-react";

import { getCompanyList } from "@/lib/api/company";
import { getPlantList } from "@/lib/api/plant";
import { getCourierList } from "@/lib/api/courier";
import { getCorrespondenceTypeList } from "@/lib/api/correspondenceType";
import { getCorrespondentList } from "@/lib/api/correspondent";
import { ApiSelect } from "@/components/ui/ApiSelect";
import { createInward } from "@/lib/api/inward";
import { toast } from "@/hooks/use-toast";
const fetchCompanies = () => getCompanyList();
const fetchPlants = () => getPlantList();
const fetchCouriers = () => getCourierList();
const fetchCorrespondenceTypes = () => getCorrespondenceTypeList();
const fetchCorrespondents = () => getCorrespondentList();
// ─── Constants ────────────────────────────────────────────────────────────────

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─── Reusable components ──────────────────────────────────────────────────────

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
            ? "black"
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

function StyledTextarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return (
    <textarea
      {...props}
      className="w-full rounded-lg border border-gray-200 bg-gray-50 text-sm px-3 py-2.5 focus:outline-none focus:ring-1 focus:bg-white resize-none placeholder:text-gray-300 text-gray-700"
      style={{ "--tw-ring-color": PRIMARY } as React.CSSProperties}
    />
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

const defaultForm = {
  correspondenceDate: "",
  correspondenceType: "", // stores correspondenceTypeId
  senderLetterNo: "",
  company: "", // stores companyId
  plant: "", // stores plantId
  subject: "",
  description: "",
  remarks: "",
  sendBy: "", // stores senderCorrespondentId
  recipientName: "", // stores recipientCorrespondentId
  receivedBy: "",
  receiveDate: "",
  courierName: "", // stores courierId
  docketNo: "",
  courierDate: "",
};

export default function CreateInwardPage() {
  const router = useRouter();
  const [form, setForm] = useState(defaultForm);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set =
    (field: keyof typeof defaultForm) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;

      setForm((prev) => ({
        ...prev,
        [field]: value,
      }));

      // ✅ Clear error immediately when user types/selects
      if (value.trim() !== "") {
        setErrors((prev) => ({
          ...prev,
          [field]: "",
        }));
      }
    };
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!form.correspondenceDate)
      newErrors.correspondenceDate = "Correspondence date is required";

    if (!form.correspondenceType)
      newErrors.correspondenceType = "Correspondence type is required";

    if (!form.company) newErrors.company = "Company is required";

    if (!form.plant) newErrors.plant = "Plant / Project is required";

    if (!form.subject.trim()) newErrors.subject = "Subject is required";

    if (!form.sendBy) newErrors.sendBy = "Sender correspondent is required";

    if (!form.recipientName)
      newErrors.recipientName = "Recipient name is required";

    if (!form.receiveDate) newErrors.receiveDate = "Receive date is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      await createInward({
        inCorrespondenceDate: form.correspondenceDate || undefined,
        correspondenceTypeId: form.correspondenceType
          ? Number(form.correspondenceType)
          : undefined,
        companyId: form.company ? Number(form.company) : undefined,
        plantId: form.plant ? Number(form.plant) : undefined,
        subject: form.subject || undefined,
        description: form.description || undefined,
        senderCorrespondentId: form.sendBy ? Number(form.sendBy) : undefined,
        senderLetterNo: form.senderLetterNo || undefined,
        recipientCorrespondentId: form.recipientName
          ? Number(form.recipientName)
          : undefined,
        receiveBy: form.receivedBy || undefined,
        receiveDate: form.receiveDate || undefined,
        courierId: form.courierName ? Number(form.courierName) : undefined,
        courierDocketNo: form.docketNo || undefined,
        courierDate: form.courierDate || undefined,
        remarks: form.remarks || undefined,
      });

      router.push("/dashboard/inward");
      toast({
        title: "Inward Created",
        description: "The inward document has been created successfully.",
      });
    } catch (err: any) {
      console.error("Failed to create inward:", err);
      toast({
        title: "Failed to Create Inward",
        description:
          err?.message ||
          "An error occurred while creating the inward document.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2 ">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/inward"
            className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={16} className="text-gray-500" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Add Inward Document
          </h1>
        </div>
      </div>

      {/* ── Section 1: Correspondence Info ── */}
      <Card className="border border-gray-100 ">
        <CardContent className="p-5">
          <SectionTitle step={1} title="Correspondence Info" />
          <div className="grid grid-cols-3 gap-5">
            <FormField
              label="Correspondence No."
              required
              hint="Auto-generated"
            >
              <StyledInput disabled />
            </FormField>
            <FormField label="Correspondence Date" required>
              <>
                <StyledInput
                  type="date"
                  value={form.correspondenceDate}
                  onChange={set("correspondenceDate")}
                />
                {errors.correspondenceDate && (
                  <p className="text-xs text-red-500">
                    {errors.correspondenceDate}
                  </p>
                )}
              </>
            </FormField>
            <FormField label="Correspondence Type" required>
              <ApiSelect
                apiFn={fetchCorrespondenceTypes}
                mapOption={(ct) => ({
                  label: ct.correspondenceTypeName ?? "",
                  value: String(ct.id),
                })}
                placeholder="Select correspondence type…"
                value={form.correspondenceType}
                onChange={(val) =>
                  setForm((f) => ({ ...f, correspondenceType: val }))
                }
                onClearError={() =>
                  setErrors((prev) => ({
                    ...prev,
                    correspondenceType: "",
                  }))
                }
              />
              {errors.correspondenceType && (
                <p className="text-xs text-red-500">
                  {errors.correspondenceType}
                </p>
              )}
            </FormField>
            <FormField
              label="Sender's Letter No."
              hint="Reference no. from sender"
            >
              <StyledInput
                value={form.senderLetterNo}
                onChange={set("senderLetterNo")}
              />
            </FormField>
            <FormField label="Company Name" required>
              <ApiSelect
                apiFn={fetchCompanies}
                mapOption={(c) => ({ label: c.name, value: String(c.id) })}
                placeholder="Select company…"
                value={form.company}
                onChange={(val) => setForm((f) => ({ ...f, company: val }))}
                onClearError={() =>
                  setErrors((prev) => ({
                    ...prev,
                    company: "",
                  }))
                }
              />
              {errors.company && (
                <p className="text-xs text-red-500">{errors.company}</p>
              )}
            </FormField>
            <FormField label="Plant / Project" required>
              <ApiSelect
                apiFn={fetchPlants}
                mapOption={(p) => ({
                  label: p.name,
                  value: String(p.id),
                })}
                placeholder="Select plant…"
                value={form.plant}
                onChange={(val) => setForm((f) => ({ ...f, plant: val }))}
                onClearError={() =>
                  setErrors((prev) => ({
                    ...prev,
                    plant: "",
                  }))
                }
              />
              {errors.plant && (
                <p className="text-xs text-red-500">{errors.plant}</p>
              )}
            </FormField>
            <FormField label="Subject" required>
              <StyledInput
                placeholder="Enter the subject of this document…"
                value={form.subject}
                onChange={set("subject")}
              />
              {errors.subject && (
                <p className="text-xs text-red-500">{errors.subject}</p>
              )}
            </FormField>{" "}
            <FormField label="Description">
              <StyledTextarea
                placeholder="Describe the content in detail…"
                rows={4}
                value={form.description}
                onChange={set("description")}
              />
            </FormField>{" "}
            <FormField label="Remarks">
              <StyledTextarea
                placeholder="Any additional notes or remarks…"
                rows={4}
                value={form.remarks}
                onChange={set("remarks")}
              />
            </FormField>
            <FormField label="Send By (Correspondent)" required>
              <ApiSelect
                apiFn={fetchCorrespondents}
                mapOption={(p) => ({
                  label: p.correspondentName,
                  value: String(p.id),
                })}
                placeholder="Select correspondent…"
                value={form.sendBy}
                onChange={(val) => setForm((f) => ({ ...f, sendBy: val }))}
                onClearError={() =>
                  setErrors((prev) => ({
                    ...prev,
                    sendBy: "",
                  }))
                }
              />
              {errors.sendBy && (
                <p className="text-xs text-red-500">{errors.sendBy}</p>
              )}
            </FormField>
            <FormField label="Recipient Name" required>
              <ApiSelect
                apiFn={fetchCorrespondents}
                mapOption={(p) => ({
                  label: p.correspondentName,
                  value: String(p.id),
                })}
                placeholder="Select correspondent…"
                value={form.recipientName}
                onChange={(val) =>
                  setForm((f) => ({ ...f, recipientName: val }))
                }
                onClearError={() =>
                  setErrors((prev) => ({
                    ...prev,
                    recipientName: "",
                  }))
                }
              />
              {errors.recipientName && (
                <p className="text-xs text-red-500">{errors.recipientName}</p>
              )}
            </FormField>
            <FormField label="Received By" required>
              <StyledInput
                placeholder="Person who physically received"
                value={form.receivedBy}
                onChange={set("receivedBy")}
              />
              
            </FormField>
            <FormField label="Receive Date" required>
              <StyledInput
                type="date"
                value={form.receiveDate}
                onChange={set("receiveDate")}
              />
              {errors.receiveDate && (
                <p className="text-xs text-red-500">{errors.receiveDate}</p>
              )}
            </FormField>
            <FormField label="Courier Name">
              <ApiSelect
                apiFn={fetchCouriers}
                mapOption={(c) => ({
                  label: c.courierName,
                  value: String(c.id),
                })}
                placeholder="Select courier…"
                value={form.courierName}
                onChange={(val) => setForm((f) => ({ ...f, courierName: val }))}
                onClearError={() =>
                  setErrors((prev) => ({
                    ...prev,
                    courierName: "",
                  }))
                }
              />
            </FormField>
            <FormField label="Docket No." hint="Tracking / AWB number">
              <StyledInput
                placeholder="e.g. DTDC123456"
                value={form.docketNo}
                onChange={set("docketNo")}
              />
            </FormField>
            <FormField label="Courier Date">
              <StyledInput
                type="date"
                value={form.courierDate}
                onChange={set("courierDate")}
              />
            </FormField>
          </div>
        </CardContent>
      </Card>

      {/* ── Section 6: Attachment ── */}
      <Card className="border border-gray-100 ">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-5 pb-3 border-b border-gray-100">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold text-white shrink-0"
              style={{ backgroundColor: PRIMARY }}
            >
              2
            </div>
            <h3 className="text-sm font-bold text-gray-800">Attachment</h3>
          </div>

          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
              dragOver
                ? "border-red-400 bg-red-50"
                : "border-gray-200 bg-gray-50 hover:border-red-200 hover:bg-red-50/30"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files[0];
              if (f) setFileName(f.name);
            }}
            onClick={() => document.getElementById("create-in-file")?.click()}
          >
            <input
              id="create-in-file"
              type="file"
              className="hidden"
              accept=".pdf,image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setFileName(f.name);
              }}
            />
            {fileName ? (
              <div className="flex items-center justify-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "#FEE2E2" }}
                >
                  <FileText size={18} style={{ color: PRIMARY }} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">
                    {fileName}
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: LGRAY }}>
                    Ready to upload
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setFileName(null);
                  }}
                  className="ml-2 p-1 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <X size={15} className="text-gray-400 hover:text-red-500" />
                </button>
              </div>
            ) : (
              <>
                <Upload size={28} className="mx-auto mb-3 text-gray-300" />
                <p className="text-sm font-medium text-gray-500">
                  Drag & drop or{" "}
                  <span className="font-semibold" style={{ color: PRIMARY }}>
                    browse files
                  </span>
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Supports PDF and images · max 10 MB
                </p>
              </>
            )}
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
          <Link href="/dashboard/inward">Cancel</Link>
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
              Saving…
            </span>
          ) : (
            <>
              <Save size={15} />
              Save Document
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
