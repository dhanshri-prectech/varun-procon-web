"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import InwardFilterDrawer from "./components/InwardFilterDrawer";
import {
  FileInput,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Upload,
  ChevronDown,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Building2,
  User,
  Truck,
  Hash,
  Calendar,
  ArrowLeft,
  Paperclip,
  Link2,
  MessageSquare,
  File,
} from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { searchInward, updateInwardStatus } from "@/lib/api/inward";

// ─── Constants ────────────────────────────────────────────────────────────────

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─── Types ────────────────────────────────────────────────────────────────────

type Status = "Delivered" | "Received" | "Replied";

interface InwardDoc {
  id: number;
  inCorrespondenceNo: string;
  inCorrespondenceDate: string;
  correspondenceType: string;
  correspondenceTypeId: number;
  companyName: string;
  plantName: string;
  subject: string;
  senderCorrespondentName: string; 
  receiveBy: string;
  receiveDate: string;
  courierName: string;
  courierDocketNo: string | null;
  status: number;
  statusName: string; 
  description?: string;
  senderLetterNo?: string;
  recipientName?: string;
  remarks?: string;
  hasAttachment?: boolean;
  linkedOutwardNo?: string;
}

const statusDisplay: Record<
  string,
  { bg: string; color: string; icon: React.ReactNode }
> = {
  Delivered: { bg: "#FEF3C7", color: "#D97706", icon: <Clock size={12} /> },
  Received: {
    bg: "#EEF2FF",
    color: "#3B6EF5",
    icon: <AlertCircle size={12} />,
  },
  Replied: {
    bg: "#DCFCE7",
    color: "#16A34A",
    icon: <CheckCircle2 size={12} />,
  },
};

const typeConfig: Record<string, { bg: string; color: string }> = {
  Letter: { bg: "#EDE9FE", color: "#7C3AED" },
  Parcel: { bg: "#FEF3C7", color: "#D97706" },
  Documents: { bg: "#EEF2FF", color: "#3B6EF5" },
};

// ─── Shared small components ──────────────────────────────────────────────────

function DetailRow({
  icon,
  label,
  value,
  valueColor,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  valueColor?: string;
}) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-lg flex items-start mt-1.5 justify-center shrink-0">
        <span style={{ color: PRIMARY }}>{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 font-medium text-[13px]  mb-0.5">{label}</p>
        <p
          className="text-[13px] font-medium text-gray-600 "
          style={valueColor ? { color: valueColor } : {}}
        >
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200  overflow-hidden">
      <div
        className="flex items-center gap-2 px-4 py-3 border-b border-gray-200"
        style={{ backgroundColor: "#FFF9F9" }}
      >
        <span style={{ color: PRIMARY }}>{icon}</span>
        <p
          className="text-xs font-bold uppercase tracking-widest"
          style={{ color: PRIMARY }}
        >
          {title}
        </p>
      </div>
      <div className="px-4 divide-y divide-gray-50">{children}</div>
    </div>
  );
}

// ─── View Drawer ──────────────────────────────────────────────────────────────

function InwardViewDrawer({
  doc,
  onClose,
  onEdit,
}: {
  doc: InwardDoc;
  onClose: () => void;
  onEdit: () => void;
}) {
  const sc = statusDisplay[doc.statusName] ?? {
    bg: "#F3F4F6",
    color: "#6B7280",
    icon: null,
  };
  const tc = typeConfig[doc.correspondenceType] ?? {
    bg: "#F3F4F6",
    color: "#6B7280",
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-screen w-full max-w-[1200px] z-50 bg-white flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-gray-800 text-base">
                  {doc.inCorrespondenceNo}
                </h2>

                {/* <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[12px] font-semibold"
                  style={{ backgroundColor: sc.bg, color: sc.color }}
                >
                  {sc.icon} {sc.label}
                </span> */}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <X size={17} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Subject hero strip */}
        <div className="px-6 py-2 bg-white border-b border-gray-200 ">
          <p className="text-sm  font-bold  mb-1 text-gray-800">
            Subject:{" "}
            <span className="text-sm font-bold text-gray-800 leading-snug">
              {doc.subject}
            </span>
          </p>

          {doc.description && (
            <p className="text-sm mb-1 font-bold text-gray-800">
              {" "}
              Description:{" "}
              <span className="text-sm text-gray-800 font-normal mt-1.5 leading-relaxed">
                {doc.description}
              </span>
            </p>
          )}
        </div>
        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 ">
          {/* Correspondence Info */}
          <SectionCard title="Correspondence Info" icon={<File size={14} />}>
            <div className="grid grid-cols-4">
              <DetailRow
                icon={<Hash size={13} />}
                label="Correspondence No."
                value={doc.inCorrespondenceNo}
              />
              <DetailRow
                icon={<Calendar size={13} />}
                label="Correspondence Date"
                value={new Date(doc.inCorrespondenceDate).toLocaleDateString(
                  "en-IN",
                  { day: "2-digit", month: "long", year: "numeric" },
                )}
              />{" "}
              <DetailRow
                icon={<FileText size={13} />}
                label="Correspondence Type"
                value={doc.correspondenceType}
              />
              <DetailRow
                icon={<Hash size={13} />}
                label="Sender Letter No."
                value={doc.senderLetterNo}
              />{" "}
              <DetailRow
                icon={<Building2 size={13} />}
                label="Company"
                value={doc.companyName}
              />
              <DetailRow
                icon={<Building2 size={13} />}
                label="Plant"
                value={doc.plantName}
              />{" "}
              <DetailRow
                icon={<User size={13} />}
                label="Send By"
                value={
                  <div className="flex items-center gap-2 mt-0.5">
                    <span>{doc.senderCorrespondentName}</span>
                  </div>
                }
              />{" "}
              <DetailRow
                icon={<User size={13} />}
                label="Received By"
                value={doc.receiveBy}
              />
              <DetailRow
                icon={<Calendar size={13} />}
                label="Receive Date"
                value={new Date(doc.receiveDate).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              />{" "}
              {doc.remarks && (
                <DetailRow
                  icon={<MessageSquare size={13} />}
                  label="Remarks"
                  value={doc.remarks}
                />
              )}
              <DetailRow
                icon={<Truck size={13} />}
                label="Courier Name"
                value={doc.courierName}
              />
              <DetailRow
                icon={<Hash size={13} />}
                label="Docket No."
                value={doc.courierDocketNo}
              />
              {/* <DetailRow
                icon={<Calendar size={13} />}
                label="Courier Date"
                value={new Date(doc.courierDate).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              /> */}
            </div>
          </SectionCard>

          {/* Attachment */}
          <SectionCard title="Attachment" icon={<Paperclip size={14} />}>
            {doc.hasAttachment ? (
              <div className="py-3">
                <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-200 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center">
                      <FileText size={15} style={{ color: PRIMARY }} />
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-gray-800">
                        {doc.inCorrespondenceNo}_document.pdf
                      </p>
                      <p
                        className="text-[12px] mt-0.5"
                        style={{ color: LGRAY }}
                      >
                        PDF · 248 KB
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs gap-1 font-medium"
                  >
                    <Download size={12} /> Download
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center">
                <Paperclip size={24} className="mx-auto mb-2 text-gray-200" />
                <p className="text-xs text-gray-400">No attachment</p>
              </div>
            )}
          </SectionCard>
        </div>
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function InwardDocumentsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewDoc, setViewDoc] = useState<InwardDoc | null>(null);
  const [filters, setFilters] = useState({
    search: "",
    type: "",
    status: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 7;
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [data, setData] = useState<InwardDoc[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [fetching, setFetching] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

 const fetchData = async (page: number, currentFilters: any) => {
  setFetching(true);
  try {
    const payload: any = {
      startAt: (page - 1) * perPage + 1,
      pageSize: perPage,
      sortBy: null,
      sortDesc: true,
    };

    if (currentFilters.inCorrespondenceNo)                payload.inCorrespondenceNo                = currentFilters.inCorrespondenceNo;
    if (currentFilters.type)                  payload.correspondenceType    = currentFilters.type;
    if (currentFilters.status)                payload.status                = currentFilters.status;
    if (currentFilters.companyId)             payload.companyId             = currentFilters.companyId;
    if (currentFilters.plantId)               payload.plantId               = currentFilters.plantId;
    if (currentFilters.courierId)             payload.courierId             = currentFilters.courierId;
    if (currentFilters.correspondenceTypeId)  payload.correspondenceTypeId  = currentFilters.correspondenceTypeId;
    if (currentFilters.senderCorrespondentId) payload.senderCorrespondentId = currentFilters.senderCorrespondentId;
    if (currentFilters.inCorrespondenceDate)              payload.inCorrespondenceDate              = currentFilters.inCorrespondenceDate;
    if (currentFilters.dateTo)                payload.dateTo                = currentFilters.dateTo;
    if (currentFilters.receiveBy)             payload.receiveBy             = currentFilters.receiveBy;

    const res = (await searchInward(payload)) as any;
    setData(res.items ?? []);
    setTotalCount(res.totalCount ?? 0);
  } catch (err) {
    console.error("Failed to fetch inward list:", err);
  } finally {
    setFetching(false);
  }
};

  // Fetch on mount and whenever page or filters change
  useEffect(() => {
    fetchData(currentPage, filters);
  }, [currentPage, filters]);

  // Reset to page 1 when filters change
  const handleFiltersChange = (newFilters: typeof filters) => {
    setCurrentPage(1);
    setFilters(newFilters);
  };

  const totalPages = Math.ceil(totalCount / perPage);
  const filtered = Array.isArray(data) ? data : [];
  const paginated = filtered;

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await updateInwardStatus(id);
      await fetchData(currentPage, filters);
    } catch (err) {
      console.error("Failed to delete:", err);
    } finally {
      setDeletingId(null);
    }
  };
  return (
    <div className="space-y-5">
      {/* Table */}
      <Card className="border border-gray-200  overflow-hidden">
        <CardHeader className=" border-b border-gray-200 py-3 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 ">
                Inward Documents
              </h1>
              <p className="text-sm mt-0.5" style={{ color: LGRAY }}>
                Record and manage all documents received by Varun Procon
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-9 gap-1.5 text-sm font-medium text-gray-600 cursor-pointer"
                onClick={() => setFilterDrawerOpen(true)}
              >
                <Filter size={18} />
                Filters
              </Button>
              <Button
                size="sm"
                className="h-9 gap-1.5 text-sm font-semibold text-white cursor-pointer"
                style={{
                  backgroundColor: PRIMARY,
                  boxShadow: "0 3px 12px rgba(194,29,46,0.3)",
                }}
                onClick={() => setDrawerOpen(true)}
              >
                <Link
                  className="flex items-center gap-1.5"
                  href="/dashboard/inward/create"
                >
                  <Plus size={15} />
                  Add Inward
                </Link>
              </Button>
            </div>
          </div>
        </CardHeader>

        <div
          className={
            totalPages > 1
              ? "h-[calc(100vh-223px)] overflow-hidden"
              : "min-h-[calc(100vh-223px)]"
          }
        >
          {fetching && (
            <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center">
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
          )}
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-gray-200">
                {[
                  { label: "Actions", w: "w-[7%]" },
                  { label: "Doc No. / Date", w: "w-[14%]" },
                  { label: "Type", w: "w-[9%]" },
                  { label: "Project", w: "w-[16%]" },
                  { label: "Subject", w: "w-[19%]" },
                  { label: "Send By", w: "w-[12%]" },
                  { label: "Received By", w: "w-[12%]" },
                  { label: "Courier", w: "w-[11%]" },
                  { label: "Status", w: "w-[9%]" },
                ].map((h) => (
                  <th
                    key={h.label}
                    className={`text-left px-2 py-3 text-[12px] text-gray-600 bg-gray-100 font-bold uppercase tracking-wider`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-16 text-center">
                    <FileInput
                      size={36}
                      className="mx-auto mb-3 text-gray-200"
                    />
                    <p className="text-sm font-medium text-gray-400">
                      No documents found
                    </p>
                    <p className="text-xs text-gray-300 mt-1">
                      Try adjusting filters or add a new document
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((doc, i) => {
                  const sc = statusDisplay[doc.statusName] ?? {
                    bg: "#F3F4F6",
                    color: "#6B7280",
                    icon: null,
                  };
                  const tc = typeConfig[doc.correspondenceType] ?? {
                    bg: "#F3F4F6",
                    color: "#6B7280",
                  };
                  return (
                    <tr
                      key={doc.id}
                      className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-gray-50/30"}`}
                    >
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-0.5">
                          <button
                            className="p-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                            title="View"
                            onClick={() => setViewDoc(doc)}
                          >
                            <Eye size={17} style={{ color: "#3B6EF5" }} />
                          </button>
                          <button
                            className="p-1 rounded-lg hover:bg-amber-50 transition-colors"
                            title="Edit"
                          >
                            <Link href={`/dashboard/inward/${doc.id}/edit`}>
                              <Pencil size={16} />
                            </Link>
                          </button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <button
                                className="p-1 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 size={16} style={{ color: PRIMARY }} />
                              </button>
                            </AlertDialogTrigger>

                            <AlertDialogContent className="sm:max-w-md rounded-2xl border border-gray-200 bg-white shadow-2xl z-[9999]">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-lg font-bold text-gray-900">
                                  Delete Document?
                                </AlertDialogTitle>

                                <AlertDialogDescription className="text-sm text-gray-500 leading-relaxed">
                                  Are you sure you want to delete{" "}
                                  <span className="font-semibold text-gray-800">
                                    {doc.inCorrespondenceNo}
                                  </span>
                                  ? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>

                              <AlertDialogFooter className="gap-2">
                                <AlertDialogCancel className="rounded-lg">
                                  Cancel
                                </AlertDialogCancel>

                                <AlertDialogAction
                                  className="rounded-lg text-white"
                                  style={{ backgroundColor: PRIMARY }}
                                  disabled={deletingId === doc.id}
                                  onClick={() => handleDelete(doc.id)}
                                >
                                  {deletingId === doc.id ? (
                                    <span className="flex items-center gap-2">
                                      <svg
                                        className="animate-spin h-3.5 w-3.5 text-white"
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
                                      Deleting…
                                    </span>
                                  ) : (
                                    "Delete"
                                  )}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1">
                          <span
                            className="font-bold text-[12px] truncate block"
                            style={{ color: PRIMARY }}
                          >
                            {doc.inCorrespondenceNo}
                          </span>
                          {/* {doc.hasAttachment && (
                            <FileText
                              size={10}
                              className="text-gray-300 shrink-0"
                            />
                          )} */}
                        </div>
                        <p className="text-[12px] mt-0.5 truncate text-gray-600 ">
                          {new Date(
                            doc.inCorrespondenceDate,
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </td>
                      <td className="px-2 py-3">
                        <span
                          className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[12px] font-semibold"
                          style={{ backgroundColor: tc.bg, color: tc.color }}
                        >
                          {doc.correspondenceType}
                        </span>
                      </td>
                      <td className="px-2 py-3">
                        <p className="text-[12px]  text-gray-600 truncate">
                          {doc.plantName}
                        </p>
                        {/* <p
                          className="text-[12px] mt-0.5 truncate"
                          style={{ color: LGRAY }}
                        >
                          {doc.plant}
                        </p> */}
                      </td>
                      <td className="px-2 py-3">
                        <p
                          className="text-[12px] font-medium text-gray-600 truncate"
                          title={doc.subject}
                        >
                          {doc.subject}
                        </p>
                        <p className="text-[12px] mt-0.5 truncate text-gray-600 ">
                          {doc.senderLetterNo}
                        </p>
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1">
                          <span className="text-[12px] text-gray-600 truncate">
                            {doc.senderCorrespondentName}
                          </span>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <p className="text-[12px] text-gray-600 truncate">
                          {doc.receiveBy}
                        </p>
                      </td>
                      <td className="px-2 py-3">
                        <p className="text-[12px] font-medium text-gray-600 truncate">
                          {doc.courierName}
                        </p>
                        <p className="text-[12px] mt-0.5 truncate text-gray-600 ">
                          {doc.courierDocketNo}
                        </p>
                      </td>
                      <td className="px-2 py-3">
                        <span
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[12px] font-semibold"
                          style={{ backgroundColor: sc.bg, color: sc.color }}
                        >
                          {doc.statusName}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-5 border-t border-gray-200 bg-white flex py-2 items-center justify-between">
            <CardTitle className="text-sm font-semibold text-gray-600">
              Total Document{totalCount !== 1 ? "s" : ""} : {totalCount}
            </CardTitle>

            <div className="flex items-center gap-1">
              <p className="text-xs" style={{ color: LGRAY }}>
                Showing {(currentPage - 1) * perPage + 1}–
                {Math.min(currentPage * perPage, totalCount)} of {totalCount}
              </p>

              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} className="text-gray-500" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className="w-8 h-8 rounded-lg text-xs font-semibold border"
                  style={
                    p === currentPage
                      ? {
                          backgroundColor: PRIMARY,
                          color: "white",
                          borderColor: PRIMARY,
                        }
                      : {
                          backgroundColor: "white",
                          color: "#6B7280",
                          borderColor: "#E5E7EB",
                        }
                  }
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} className="text-gray-500" />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Drawers */}
      <InwardFilterDrawer
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        filters={filters}
        setFilters={handleFiltersChange}
      />
      {viewDoc && (
        <InwardViewDrawer
          doc={viewDoc}
          onClose={() => setViewDoc(null)}
          onEdit={() => {
            setViewDoc(null);
            setDrawerOpen(true);
          }}
        />
      )}
    </div>
  );
}
