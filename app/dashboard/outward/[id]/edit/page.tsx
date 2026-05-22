"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

import {
  ArrowLeft,
  Upload,
  Save,
  Trash2,
  Download,
  PaperclipIcon,
} from "lucide-react";

import {
  getOutwardById,
  updateOutward,
} from "@/lib/api/outward";

import { getCompanyList } from "@/lib/api/company";
import { getPlantList } from "@/lib/api/plant";
import { getCourierList } from "@/lib/api/courier";
import { getCorrespondenceTypeList } from "@/lib/api/correspondenceType";
import { getCorrespondentList } from "@/lib/api/correspondent";

import { ApiSelect } from "@/components/ui/ApiSelect";
import { toast } from "@/hooks/use-toast";

// ─────────────────────────────────────────────────────────────

const fetchCompanies = () => getCompanyList();
const fetchPlants = () => getPlantList();
const fetchCouriers = () => getCourierList();
const fetchCorrespondenceTypes = () => getCorrespondenceTypeList();
const fetchCorrespondents = () => getCorrespondentList();

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─────────────────────────────────────────────────────────────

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
        {required && (
          <span style={{ color: PRIMARY }}> *</span>
        )}
      </Label>

      {children}

      {hint && (
        <p
          className="text-[10px]"
          style={{ color: LGRAY }}
        >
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
      className="w-full rounded-lg border border-gray-200 bg-gray-50 text-sm px-3 py-2.5 focus:outline-none focus:ring-1 focus:bg-white resize-none placeholder:text-gray-300 text-gray-700"
      style={
        {
          "--tw-ring-color": PRIMARY,
        } as React.CSSProperties
      }
    />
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
    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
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

// ─────────────────────────────────────────────────────────────

const emptyForm = {
  correspondenceDate: "",
  correspondenceType: "",
  company: "",
  plant: "",
  subject: "",
  description: "",
  remarks: "",
  correspondentId: "",
  senderName: "",
  sendBy: "",
  sendDate: "",
  courierName: "",
  docketNo: "",
  courierDate: "",
  specialNote: "",
};

// ─────────────────────────────────────────────────────────────

export default function EditOutwardPage() {
  const router = useRouter();
  const params = useParams();

  const outwardId = Number(params.id);

  const [correspondenceNo, setCorrespondenceNo] =
    useState("");

  const [form, setForm] = useState(emptyForm);

  const [dragOver, setDragOver] = useState(false);

  const [fileName, setFileName] = useState<string | null>(
    null
  );

  const [uploadedPath, setUploadedPath] = useState<
    string | null
  >(null);

  const [fetching, setFetching] = useState(true);

  const [fetchError, setFetchError] = useState("");

  const [loading, setLoading] = useState(false);

  const [saveError, setSaveError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ─────────────────────────────────────────────────────────

  useEffect(() => {
    if (!outwardId) return;

    setFetching(true);

    getOutwardById(outwardId)
      .then((doc: any) => {
        setCorrespondenceNo(
          doc.outCorrespondenceNo ?? ""
        );

        setForm({
          correspondenceDate:
            doc.outCorrespondenceDate?.split("T")[0] ??
            "",

          correspondenceType:
            doc.correspondenceTypeId
              ? String(doc.correspondenceTypeId)
              : "",

          company: doc.companyId
            ? String(doc.companyId)
            : "",

          plant: doc.plantId
            ? String(doc.plantId)
            : "",

          subject: doc.subject ?? "",

          description: doc.description ?? "",

          remarks: doc.remarks ?? "",

          correspondentId: doc.correspondentId
            ? String(doc.correspondentId)
            : "",

          senderName: doc.senderName ?? "",

          sendBy: doc.sendBy
            ? doc.sendBy
            : "",

          sendDate:
            doc.sendDate?.split("T")[0] ?? "",

          courierName: doc.courierId
            ? String(doc.courierId)
            : "",

          docketNo: doc.courierDocketNo ?? "",

          courierDate:
            doc.courierDate?.split("T")[0] ?? "",

          specialNote: doc.specialNote ?? "",
        });

        if (doc.attachment) {
          setFileName(doc.attachment);
          setUploadedPath(doc.attachment);
        }
      })
      .catch(() =>
        setFetchError("Failed to load document.")
      )
      .finally(() => setFetching(false));
  }, [outwardId]);

  // ─────────────────────────────────────────────────────────

  const set =
    (field: keyof typeof emptyForm) =>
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

      clearError(field);
    };

     const clearError = (field: keyof typeof emptyForm) => {
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };
  // ─────────────────────────────────────────────────────────

  const handleSave = async () => {
     const newErrors: Record<string, string> = {};

  if (!form.correspondenceDate)
    newErrors.correspondenceDate = "Correspondence date is required";

  if (!form.correspondenceType)
    newErrors.correspondenceType = "Correspondence type is required";

  if (!form.company)
    newErrors.company = "Company is required";

  if (!form.plant)
    newErrors.plant = "Plant / Project is required";

  if (!form.subject.trim())
    newErrors.subject = "Subject is required";

  if (!form.correspondentId)
    newErrors.correspondentId = "Recipient is required";

  if (!form.sendBy.trim())
    newErrors.sendBy = "Send by is required";

  if (!form.sendDate)
    newErrors.sendDate = "Send date is required";

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setSaveError("");

    try {
      await updateOutward(outwardId, {
        id: outwardId,

        outCorrespondenceNo: correspondenceNo,

        outCorrespondenceDate:
          form.correspondenceDate || undefined,

        correspondenceTypeId:
          form.correspondenceType
            ? Number(form.correspondenceType)
            : undefined,

        companyId: form.company
          ? Number(form.company)
          : undefined,

        plantId: form.plant
          ? Number(form.plant)
          : undefined,

        subject: form.subject || undefined,

        description:
          form.description || undefined,

        correspondentId:
          form.correspondentId
            ? Number(form.correspondentId)
            : undefined,

     
        sendBy: form.sendBy
          ? form.sendBy
          : undefined,

        sendDate:
          form.sendDate || undefined,

        courierId: form.courierName
          ? Number(form.courierName)
          : undefined,

        courierDocketNo:
          form.docketNo || undefined,

        courierDate:
          form.courierDate || undefined,

        specialNote:
          form.specialNote || undefined,

        remarks: form.remarks || undefined,

        attachment:
          uploadedPath ?? undefined,
      });
 toast({
        title: "Document updated",
        description: "The outward document has been successfully updated.",
      });
      router.push("/dashboard/outward");
      
    } catch (err: any) {
      console.error("Update error:", err);

     toast({
        title: "Failed to Update Outward",
        description:
          err?.message ||
          "An error occurred while updating the outward document.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────────────────

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <svg
          className="animate-spin h-6 w-6"
          style={{ color: PRIMARY }}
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
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <p className="text-sm text-red-500">
          {fetchError}
        </p>

        <Button
          variant="outline"
          onClick={() =>
            router.push("/dashboard/outward")
          }
        >
          <ArrowLeft size={14} className="mr-1" />
          Back
        </Button>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────

  return (
    <div className="space-y-2">
      {/* Header */}

      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/outward"
          className="p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft
            size={16}
            className="text-gray-500"
          />
        </Link>

        <h1 className="text-xl font-bold text-gray-900 tracking-tight">
          Edit Outward Document
        </h1>
      </div>

      {/* Form */}

      <Card className="border border-gray-100">
        <CardContent className="p-6">
          <SectionTitle
            step={1}
            title="Correspondence Info"
          />

          <div className="grid grid-cols-3 gap-5">
            <FormField
              label="Correspondence No."
              required
              hint="Auto-generated"
            >
              <StyledInput
                value={correspondenceNo}
                disabled
              />
            </FormField>

            <FormField
              label="Correspondence Date"
              required
            >
              <StyledInput
                type="date"
                value={form.correspondenceDate}
                onChange={set(
                  "correspondenceDate"
                )}
              />
                {errors.correspondenceDate && (
      <p className="text-xs text-red-500">
        {errors.correspondenceDate}
      </p>
    )}
            </FormField>

            <FormField
              label="Correspondence Type"
              required
            >
              <ApiSelect
                apiFn={fetchCorrespondenceTypes}
                mapOption={(ct) => ({
                  label:
                    ct.correspondenceTypeName ?? "",
                  value: String(ct.id),
                })}
                placeholder="Select type…"
                value={form.correspondenceType}
                onChange={(val) =>
                  setForm((f) => ({
                    ...f,
                    correspondenceType: val,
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
              label="Company Name"
              required
            >
              <ApiSelect
                apiFn={fetchCompanies}
                mapOption={(c) => ({
                  label: c.name,
                  value: String(c.id),
                })}
                placeholder="Select company…"
                value={form.company}
                onChange={(val) =>
                  setForm((f) => ({
                    ...f,
                    company: val,
                  }))
                }
              />
              {errors.company && (
  <p className="text-xs text-red-500">
    {errors.company}
  </p>
)}
            </FormField>

            <FormField
              label="Plant / Project"
              required
            >
              <ApiSelect
                apiFn={fetchPlants}
                mapOption={(p) => ({
                  label: p.name,
                  value: String(p.id),
                })}
                placeholder="Select plant…"
                value={form.plant}
                onChange={(val) =>
                  setForm((f) => ({
                    ...f,
                    plant: val,
                  }))
                }
              />
              {errors.plant && (
  <p className="text-xs text-red-500">
    {errors.plant}
  </p>
)}
            </FormField>

            <FormField label="Subject" required>
              <StyledInput
                placeholder="Enter subject…"
                value={form.subject}
                onChange={set("subject")}
              />
              {errors.subject && (
  <p className="text-xs text-red-500">
    {errors.subject}
  </p>
)}
            </FormField>

            <FormField label="Description">
              <StyledTextarea
                placeholder="Describe the content…"
                rows={4}
                value={form.description}
                onChange={set("description")}
              />
            </FormField>

            <FormField label="Remarks">
              <StyledTextarea
                placeholder="Any additional notes…"
                rows={4}
                value={form.remarks}
                onChange={set("remarks")}
              />
            </FormField>

            <FormField
              label="Send To"
              required
            >
              <ApiSelect
                apiFn={fetchCorrespondents}
                mapOption={(p) => ({
                  label: p.correspondentName,
                  value: String(p.id),
                })}
                placeholder="Select correspondent…"
                value={form.correspondentId}
                onChange={(val) =>
                  setForm((f) => ({
                    ...f,
                    correspondentId: val,
                  }))
                }
              />
              {errors.correspondentId && (
  <p className="text-xs text-red-500">
    {errors.correspondentId}
  </p>
)}
            </FormField>

           <FormField label="Send By" required>
              <StyledInput
                placeholder="Person who dispatched"
                value={form.sendBy}
                onChange={set("sendBy")}
              />
              {errors.sendBy && (
  <p className="text-xs text-red-500">
    {errors.sendBy}
  </p>
)}
            </FormField>

            <FormField
              label="Send Date"
              required
            >
              <StyledInput
                type="date"
                value={form.sendDate}
                onChange={set("sendDate")}
              />
              {errors.sendDate && (
  <p className="text-xs text-red-500">
    {errors.sendDate}
  </p>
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
                onChange={(val) =>
                  setForm((f) => ({
                    ...f,
                    courierName: val,
                  }))
                }
              />
            </FormField>

            <FormField
              label="Docket No."
              hint="Tracking / AWB number"
            >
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

            <FormField label="Special Note">
              <StyledTextarea
                placeholder="Important note…"
                rows={4}
                value={form.specialNote}
                onChange={set("specialNote")}
              />
            </FormField>
          </div>
        </CardContent>
      </Card>

      {/* Attachment */}

      <Card className="border border-gray-100">
        <CardContent className="p-6">
          <SectionTitle
            step={2}
            title="Attachments"
          />

          <div className="space-y-2">
            {fileName ? (
              <div className="p-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center">
                    <PaperclipIcon
                      size={14}
                      style={{ color: PRIMARY }}
                    />
                  </div>

                  <p className="text-sm font-semibold text-gray-800">
                    {fileName}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-lg"
                    type="button"
                    onClick={() =>
                      uploadedPath &&
                      window.open(
                        uploadedPath,
                        "_blank"
                      )
                    }
                  >
                    <Download size={14} />
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    type="button"
                    className="rounded-lg border-red-200 text-red-600 hover:bg-red-50"
                    onClick={() => {
                      setFileName(null);
                      setUploadedPath(null);
                    }}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-gray-200 rounded-xl p-6 text-center bg-gray-50">
                <p className="text-sm text-gray-400">
                  No attachments available
                </p>
              </div>
            )}

            {/* Upload */}

            <div
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                dragOver
                  ? "border-red-400 bg-red-50"
                  : "border-gray-200 bg-gray-50 hover:border-red-200 hover:bg-red-50/30"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() =>
                setDragOver(false)
              }
              onDrop={(e) => {
                e.preventDefault();

                setDragOver(false);

                const f =
                  e.dataTransfer.files[0];

                if (f) {
                  setFileName(f.name);
                  setUploadedPath(f.name);
                }
              }}
              onClick={() =>
                document
                  .getElementById("edit-out-file")
                  ?.click()
              }
            >
              <input
                id="edit-out-file"
                type="file"
                className="hidden"
                accept=".pdf,image/*"
                onChange={(e) => {
                  const f =
                    e.target.files?.[0];

                  if (f) {
                    setFileName(f.name);
                    setUploadedPath(f.name);
                  }
                }}
              />

              <div className="flex flex-col items-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: "#FEE2E2",
                  }}
                >
                  <Upload
                    size={24}
                    style={{ color: PRIMARY }}
                  />
                </div>

                <p className="text-sm font-semibold text-gray-700">
                  Drag & drop files here
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  or click to browse from your
                  computer
                </p>

                <div className="mt-4 text-[11px] text-gray-400">
                  Supports PDF, JPG, PNG · Max 10
                  MB
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}

      <div className="flex items-center justify-end gap-3 pt-2">
        {saveError && (
          <p className="text-sm text-red-500 mr-auto">
            {saveError}
          </p>
        )}

        <Button
          variant="outline"
          className="h-10 px-6 text-sm font-medium text-gray-600"
          asChild
        >
          <Link href="/dashboard/outward">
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

              Updating…
            </span>
          ) : (
            <>
              <Save size={15} />
              Update Document
            </>
          )}
        </Button>
      </div>
    </div>
  );
}