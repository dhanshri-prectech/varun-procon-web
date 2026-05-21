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
  Users,
  Hash,
  User,
  ArrowUpDown,
  X,
  CheckCircle2,
  XCircle,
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
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Correspondent {
  id: number;
  correspondentCode: string;
  correspondentName: string;
  isSender: boolean;
  isReceiver: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockCorrespondents: Correspondent[] = [
  { id: 1, correspondentCode: "COR-001", correspondentName: "Rajesh Mehta", isSender: true, isReceiver: false },
  { id: 2, correspondentCode: "COR-002", correspondentName: "Priya Nair", isSender: true, isReceiver: true },
  { id: 3, correspondentCode: "COR-003", correspondentName: "Anil Kumar", isSender: false, isReceiver: true },
  { id: 4, correspondentCode: "COR-004", correspondentName: "Sunita Rao", isSender: true, isReceiver: false },
  { id: 5, correspondentCode: "COR-005", correspondentName: "Deepak Shah", isSender: false, isReceiver: true },
  { id: 6, correspondentCode: "COR-006", correspondentName: "Meera Joshi", isSender: true, isReceiver: true },
  { id: 7, correspondentCode: "COR-007", correspondentName: "Kapil Shah", isSender: false, isReceiver: true },
  { id: 8, correspondentCode: "COR-008", correspondentName: "Admin User", isSender: true, isReceiver: true },
  { id: 9, correspondentCode: "COR-009", correspondentName: "Ravi Patel", isSender: true, isReceiver: false },
];

// ─── Badge ────────────────────────────────────────────────────────────────────

function RoleBadge({ active, label }: { active: boolean; label: string }) {
  return active ? (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[12px] font-normal"
    //   style={{ backgroundColor: "#DCFCE7", color: "#16A34A" }}
    >
     True
      {/* {label} */}
    </span>
  ) : (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[12px] font-normal"
    //   style={{ backgroundColor: "#F3F4F6", color: "#9CA3AF" }}
    >
      {/* <XCircle size={10} /> */}
      False
    </span>
  );
}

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
      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
        <span style={{ color: PRIMARY }}>{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 font-medium text-[13px] mb-0.5">{label}</p>
        <div className="text-[13px] font-medium text-gray-600">{value || "—"}</div>
      </div>
    </div>
  );
}

function CorrespondentViewDrawer({
  correspondent,
  onClose,
}: {
  correspondent: Correspondent;
  onClose: () => void;
}) {
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-screen w-full max-w-md z-50 bg-white flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#FEE2E2" }}
            >
              <Users size={17} style={{ color: PRIMARY }} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800 text-base">
                {correspondent.correspondentName}
              </h2>
              <p className="text-xs font-mono" style={{ color: LGRAY }}>
                {correspondent.correspondentCode}
              </p>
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
              <Users size={14} style={{ color: PRIMARY }} />
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: PRIMARY }}
              >
                Correspondent Details
              </p>
            </div>
            <div className="px-4 divide-y divide-gray-50">
              <DetailRow
                icon={<Hash size={13} />}
                label="Correspondent Code"
                value={
                  <span className="font-mono font-bold" style={{ color: PRIMARY }}>
                    {correspondent.correspondentCode}
                  </span>
                }
              />
              <DetailRow
                icon={<User size={13} />}
                label="Correspondent Name"
                value={correspondent.correspondentName}
              />
              <DetailRow
                icon={<ArrowUpDown size={13} />}
                label="Roles"
                value={
                  <div className="flex items-center gap-2 mt-1">
                    <RoleBadge active={correspondent.isSender} label="Sender" />
                    <RoleBadge active={correspondent.isReceiver} label="Receiver" />
                  </div>
                }
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-200 flex gap-2">
          <Button
            variant="outline"
            className="flex-1 h-10 text-sm font-medium text-gray-600"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            className="flex-1 h-10 text-sm font-semibold text-white gap-2"
            style={{ backgroundColor: PRIMARY, boxShadow: "0 4px 14px rgba(194,29,46,0.3)" }}
            asChild
          >
            <Link href={`/dashboard/correspondent/${correspondent.id}/edit`}>
              <Pencil size={14} /> Edit
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CorrespondentPage() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewCorrespondent, setViewCorrespondent] = useState<Correspondent | null>(null);
  const perPage = 7;

  const filtered = mockCorrespondents.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.correspondentName.toLowerCase().includes(q) ||
      c.correspondentCode.toLowerCase().includes(q)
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
                Correspondent Master
              </h1>
              <p className="text-sm mt-0.5" style={{ color: LGRAY }}>
                Manage all senders and receivers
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
              <Link href="/dashboard/correspondent/create">
                <Plus size={15} />
                Add Correspondent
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
                  { label: "Code", w: "w-[15%]" },
                  { label: "Name", w: "w-[35%]" },
                  { label: "Sender", w: "w-[20%]" },
                  { label: "Receiver", w: "w-[20%]" },
                ].map((h) => (
                  <th
                    key={h.label}
                    className={` text-left px-3 py-3 text-[12px] text-gray-600 bg-gray-100 font-bold uppercase tracking-wider`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-16 text-center">
                    <Users size={36} className="mx-auto mb-3 text-gray-200" />
                    <p className="text-sm font-medium text-gray-400">
                      No correspondents found
                    </p>
                    <p className="text-xs text-gray-300 mt-1">
                      Try adjusting your search or add a new correspondent
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((c, index) => (
                  <tr
                    key={c.id}
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                    }`}
                  >
                    {/* Actions */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-0.5">
                        <button
                          className="p-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                          title="View"
                          onClick={() => setViewCorrespondent(c)}
                        >
                          <Eye size={17} style={{ color: "#3B6EF5" }} />
                        </button>
                        <button
                          className="p-1 rounded-lg hover:bg-amber-50 transition-colors"
                          title="Edit"
                        >
                          <Link href={`/dashboard/correspondent/${c.id}/edit`}>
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
                                Delete Correspondent?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-sm text-gray-500 leading-relaxed">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-gray-800">
                                  {c.correspondentName}
                                </span>
                                ? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="gap-2">
                              <AlertDialogCancel className="rounded-lg">Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="rounded-lg text-white"
                                style={{ backgroundColor: PRIMARY }}
                                onClick={() => console.log("Delete:", c.id)}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>

                    {/* Code */}
                    <td className="px-3 py-3">
                      <span
                        className="font-mono text-[12px] font-bold"
                        style={{ color: PRIMARY }}
                      >
                        {c.correspondentCode}
                      </span>
                    </td>

                    {/* Name */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                       
                        <span className="font-semibold text-[12px] text-gray-800 truncate">
                          {c.correspondentName}
                        </span>
                      </div>
                    </td>

                    {/* Sender */}
                    <td className="px-3 py-3">
                      <RoleBadge active={c.isSender} label="Sender" />
                    </td>

                    {/* Receiver */}
                    <td className="px-3 py-3">
                      <RoleBadge active={c.isReceiver} label="Receiver" />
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
              Total Correspondent{filtered.length !== 1 ? "s" : ""} : {filtered.length}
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
      {viewCorrespondent && (
        <CorrespondentViewDrawer
          correspondent={viewCorrespondent}
          onClose={() => setViewCorrespondent(null)}
        />
      )}
    </div>
  );
}