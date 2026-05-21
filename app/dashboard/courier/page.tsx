"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Truck,
  Hash,
  Calendar,
  Filter,
  X,
} from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Courier {
  id: number;
  courierName: string;
  courierDocketNo: string;
  courierDate: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockCouriers: Courier[] = [
  { id: 1, courierName: "DTDC", courierDocketNo: "DTDC123456", courierDate: "2025-05-01" },
  { id: 2, courierName: "Blue Dart", courierDocketNo: "BD789012", courierDate: "2025-05-03" },
  { id: 3, courierName: "FedEx", courierDocketNo: "FDX998877", courierDate: "2025-05-08" },
  { id: 4, courierName: "Speed Post", courierDocketNo: "SP334455", courierDate: "2025-05-10" },
  { id: 5, courierName: "DHL", courierDocketNo: "DHL556677", courierDate: "2025-05-12" },
  { id: 6, courierName: "Ekart", courierDocketNo: "EK778899", courierDate: "2025-05-14" },
  { id: 7, courierName: "DTDC", courierDocketNo: "DTDC223344", courierDate: "2025-05-15" },
  { id: 8, courierName: "Blue Dart", courierDocketNo: "BD445566", courierDate: "2025-05-16" },
  { id: 9, courierName: "FedEx", courierDocketNo: "FDX112233", courierDate: "2025-05-17" },
];

// ─── View Drawer ──────────────────────────────────────────────────────────────

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-lg flex items-start mt-1.5 justify-center shrink-0 mt-0.5">
        <span style={{ color: PRIMARY }}>{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 font-medium text-[13px] mb-0.5">{label}</p>
        <p className="text-[13px] font-medium text-gray-600">{value || "—"}</p>
      </div>
    </div>
  );
}

function CourierViewDrawer({
  courier,
  onClose,
}: {
  courier: Courier;
  onClose: () => void;
}) {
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
              <h2 className="font-bold text-gray-800 text-base">
                {courier.courierName}
              </h2>
            
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <X size={17} className="text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div
              className="flex items-center gap-2 px-4 py-3 border-b border-gray-200"
              style={{ backgroundColor: "#FFF9F9" }}
            >
              <Truck size={14} style={{ color: PRIMARY }} />
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: PRIMARY }}
              >
                Courier Details
              </p>
            </div>
            <div className="grid grid-cols-4">
              <DetailRow
                icon={<Truck size={13} />}
                label="Courier Name"
                value={courier.courierName}
              />
              <DetailRow
                icon={<Hash size={13} />}
                label="Docket No."
                value={courier.courierDocketNo}
              />
              <DetailRow
                icon={<Calendar size={13} />}
                label="Courier Date"
                value={new Date(courier.courierDate).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              />
            </div>
          </div>
        </div>

    
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CourierPage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewCourier, setViewCourier] = useState<Courier | null>(null);
  const perPage = 7;

  const filtered = mockCouriers.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.courierName.toLowerCase().includes(q) ||
      c.courierDocketNo.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <div className="space-y-5">
      <Card className="border border-gray-200 overflow-hidden">
        {/* Header */}
        <CardHeader className="border-b border-gray-200 py-3 bg-white">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Courier Master
              </h1>
              <p className="text-sm mt-0.5" style={{ color: LGRAY }}>
                Manage all courier service records
              </p>
            </div>
            <Button
              className="h-9 gap-1.5 text-sm font-semibold text-white"
              style={{
                backgroundColor: PRIMARY,
                boxShadow: "0 3px 12px rgba(194,29,46,0.3)",
              }}
              asChild
            >
              <Link href="/dashboard/courier/create">
                <Plus size={15} />
                Add Courier
              </Link>
            </Button>
          </div>
        </CardHeader>

        {/* Table */}
        <div className={totalPages > 1 ? "h-[calc(100vh-223px)] overflow-hidden" : "min-h-[calc(100vh-223px)]"}>
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-gray-200">
                {[
                  { label: "Actions", w: "w-[10%]" },
                  { label: "Courier Name", w: "w-[30%]" },
                  { label: "Docket No.", w: "w-[35%]" },
                  { label: "Courier Date", w: "w-[25%]" },
                ].map((h) => (
                  <th
                    key={h.label}
                    className={`${h.w} text-left px-3 py-3 text-[12px] text-gray-600 bg-gray-100 font-bold uppercase tracking-wider`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-16 text-center">
                    <Truck size={36} className="mx-auto mb-3 text-gray-200" />
                    <p className="text-sm font-medium text-gray-400">
                      No couriers found
                    </p>
                    <p className="text-xs text-gray-300 mt-1">
                      Try adjusting your search or add a new courier
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((courier, index) => (
                  <tr
                    key={courier.id}
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                    }`}
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-0.5">
                        <button
                          className="p-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                          title="View"
                          onClick={() => setViewCourier(courier)}
                        >
                          <Eye size={17} style={{ color: "#3B6EF5" }} />
                        </button>
                        <button
                          className="p-1 rounded-lg hover:bg-amber-50 transition-colors"
                          title="Edit"
                        >
                          <Link href={`/dashboard/courier/${courier.id}/edit`}>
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
                                Delete Courier?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-sm text-gray-500 leading-relaxed">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-gray-800">
                                  {courier.courierName} – {courier.courierDocketNo}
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
                                onClick={() => console.log("Delete:", courier.id)}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>

                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                       
                        <span className="font-semibold text-[13px] text-gray-800 truncate">
                          {courier.courierName}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-3">
                      <span
                        className="font-mono text-[12px] font-semibold"
                        style={{ color: PRIMARY }}
                      >
                        {courier.courierDocketNo}
                      </span>
                    </td>

                    <td className="px-3 py-3 text-[13px] text-gray-600">
                      {new Date(courier.courierDate).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-5 border-t border-gray-200 bg-white flex py-2 items-center justify-between">
            <CardTitle className="text-sm font-semibold text-gray-600">
              Total Courier{filtered.length !== 1 ? "s" : ""} : {filtered.length}
            </CardTitle>
            <div className="flex items-center gap-1">
              <p className="text-xs" style={{ color: LGRAY }}>
                Showing {(currentPage - 1) * perPage + 1}–
                {Math.min(currentPage * perPage, filtered.length)} of {filtered.length}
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
                      ? { backgroundColor: PRIMARY, color: "white", borderColor: PRIMARY }
                      : { backgroundColor: "white", color: "#6B7280", borderColor: "#E5E7EB" }
                  }
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} className="text-gray-500" />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* View Drawer */}
      {viewCourier && (
        <CourierViewDrawer
          courier={viewCourier}
          onClose={() => setViewCourier(null)}
        />
      )}
    </div>
  );
}