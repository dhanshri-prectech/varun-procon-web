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
  Building2,
  Hash,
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
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

// ─── Constants ────────────────────────────────────────────────────────────────

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Company {
  id: number;
  code: string;
  name: string;
  shortName: string;
  address1: string;
  address2: string;
  stateId: number;
  countryId: number;
  pincode: string;
  cin: string;
  city: string;
  panNo: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockCompanies: Company[] = [
  {
    id: 1,
    code: "CMP-001",
    name: "Varun Procon Private Limited",
    shortName: "VPPL",
    address1: "Corporate House",
    address2: "SG Highway",
    stateId: 24,
    countryId: 101,
    pincode: "380015",
    cin: "U45201GJ2020PTC123456",
    city: "Ahmedabad",
    panNo: "AAFCV1234K",
  },
  {
    id: 2,
    code: "CMP-002",
    name: "GSPC Energy Limited",
    shortName: "GSPC",
    address1: "Energy Tower",
    address2: "Prahladnagar",
    stateId: 24,
    countryId: 101,
    pincode: "380051",
    cin: "L11100GJ2005PLC123456",
    city: "Ahmedabad",
    panNo: "AACCG7788D",
  },
  {
    id: 3,
    code: "CMP-003",
    name: "NTPC Limited",
    shortName: "NTPC",
    address1: "Power Station Road",
    address2: "Sector 16",
    stateId: 7,
    countryId: 101,
    pincode: "110075",
    cin: "L40101DL1975GOI007966",
    city: "Delhi",
    panNo: "AAACN0255D",
  },
];

// ─── Detail Row ───────────────────────────────────────────────────────────────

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
        <p className="text-gray-900 font-medium text-[13px] mb-0.5">
          {label}
        </p>

        <div className="text-[13px] font-medium text-gray-600">
          {value || "—"}
        </div>
      </div>
    </div>
  );
}

// ─── View Drawer ──────────────────────────────────────────────────────────────

function CompanyViewDrawer({
  company,
  onClose,
}: {
  company: Company;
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
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#FEE2E2" }}
            >
              <Building2 size={17} style={{ color: PRIMARY }} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800 text-base">
                {company.name}
              </h2>

              <p className="text-xs font-mono" style={{ color: LGRAY }}>
                {company.code}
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
              <Building2 size={14} style={{ color: PRIMARY }} />

              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: PRIMARY }}
              >
                Company Details
              </p>
            </div>

            <div className="grid grid-cols-4">
              <DetailRow
                icon={<Hash size={13} />}
                label="Company Code"
                value={
                  <span
                    className="font-mono font-bold"
                    style={{ color: PRIMARY }}
                  >
                    {company.code}
                  </span>
                }
              />

              <DetailRow
                icon={<Building2 size={13} />}
                label="Company Name"
                value={company.name}
              />

              <DetailRow
                icon={<Building2 size={13} />}
                label="Short Name"
                value={company.shortName}
              />
            </div>
          </div>
        </div>

      
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CompanyMasterPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const [viewCompany, setViewCompany] = useState<Company | null>(null);

  const perPage = 7;

  const totalPages = Math.ceil(mockCompanies.length / perPage);

  const paginated = mockCompanies.slice(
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
                Company Master
              </h1>

              <p className="text-sm mt-0.5" style={{ color: LGRAY }}>
                Manage all company records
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
              <Link href="/dashboard/company/create">
                <Plus size={15} />
                Add Company
              </Link>
            </Button>
          </div>
        </CardHeader>

        {/* Table */}

        <div
          className={
            totalPages > 1
              ? "h-[calc(100vh-223px)] overflow-hidden"
              : "min-h-[calc(100vh-223px)]"
          }
        >
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-gray-200">
                {[
                  { label: "Actions" },
                  { label: "Code" },
                  { label: "Company Name" },
                  { label: "Short Name" },
                ].map((h) => (
                  <th
                    key={h.label}
                    className="text-left px-3 py-3 text-[12px] text-gray-600 bg-gray-100 font-bold uppercase tracking-wider"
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
                    <Building2
                      size={36}
                      className="mx-auto mb-3 text-gray-200"
                    />

                    <p className="text-sm font-medium text-gray-400">
                      No companies found
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((company, index) => (
                  <tr
                    key={company.id}
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                    }`}
                  >
                    {/* Actions */}

                    <td className="px-3 py-3">
                      <div className="flex items-center gap-0.5">
                        <button
                          className="p-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                          onClick={() => setViewCompany(company)}
                        >
                          <Eye size={17} style={{ color: "#3B6EF5" }} />
                        </button>

                        <button className="p-1 rounded-lg hover:bg-amber-50 transition-colors">
                          <Link
                            href={`/dashboard/company/${company.id}/edit`}
                          >
                            <Pencil size={16} />
                          </Link>
                        </button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button className="p-1 rounded-lg hover:bg-red-50 transition-colors cursor-pointer">
                              <Trash2
                                size={16}
                                style={{ color: PRIMARY }}
                              />
                            </button>
                          </AlertDialogTrigger>

                          <AlertDialogContent className="sm:max-w-md rounded-2xl border border-gray-200 bg-white shadow-2xl z-[9999]">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-lg font-bold text-gray-900">
                                Delete Company?
                              </AlertDialogTitle>

                              <AlertDialogDescription className="text-sm text-gray-500 leading-relaxed">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-gray-800">
                                  {company.name}
                                </span>
                                ?
                              </AlertDialogDescription>
                            </AlertDialogHeader>

                            <AlertDialogFooter className="gap-2">
                              <AlertDialogCancel className="rounded-lg">
                                Cancel
                              </AlertDialogCancel>

                              <AlertDialogAction
                                className="rounded-lg text-white"
                                style={{ backgroundColor: PRIMARY }}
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
                        {company.code}
                      </span>
                    </td>

                    {/* Name */}

                    <td className="px-3 py-3">
                      <span className="font-semibold text-[12px] text-gray-800 truncate">
                        {company.name}
                      </span>
                    </td>

                    {/* Short Name */}

                    <td className="px-3 py-3">
                      <span className="text-[12px] text-gray-700">
                        {company.shortName}
                      </span>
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
              Total Companies : {mockCompanies.length}
            </CardTitle>

            <div className="flex items-center gap-1">
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-40"
              >
                <ChevronLeft size={14} className="text-gray-500" />
              </button>

              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              ).map((p) => (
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
                  setCurrentPage((p) =>
                    Math.min(totalPages, p + 1)
                  )
                }
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-gray-200 hover:bg-white disabled:opacity-40"
              >
                <ChevronRight size={14} className="text-gray-500" />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Drawer */}

      {viewCompany && (
        <CompanyViewDrawer
          company={viewCompany}
          onClose={() => setViewCompany(null)}
        />
      )}
    </div>
  );
}