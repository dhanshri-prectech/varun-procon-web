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
  Factory,
  UserSquare2,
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

interface Plant {
  id: number;
  code: string;
  name: string;
  shortName: string;
  company: string;
  supplierAccount: string;
  customerAccount: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockPlants: Plant[] = [
  {
    id: 1,
    code: "PLT-001",
    name: "Hazira Plant",
    shortName: "HZR",
    company: "Varun Procon Pvt Ltd",
    supplierAccount: "SUP-001",
    customerAccount: "CUS-001",
  },
  {
    id: 2,
    code: "PLT-002",
    name: "Ahmedabad Unit",
    shortName: "AMD",
    company: "Varun Procon Pvt Ltd",
    supplierAccount: "SUP-002",
    customerAccount: "CUS-002",
  },
  {
    id: 3,
    code: "PLT-003",
    name: "Vadodara Plant",
    shortName: "VDR",
    company: "GSPC Energy Ltd",
    supplierAccount: "SUP-003",
    customerAccount: "CUS-003",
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

function PlantViewDrawer({
  plant,
  onClose,
}: {
  plant: Plant;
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
              <Factory size={17} style={{ color: PRIMARY }} />
            </div>

            <div>
              <h2 className="font-bold text-gray-800 text-base">
                {plant.name}
              </h2>

              <p className="text-xs font-mono" style={{ color: LGRAY }}>
                {plant.code}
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
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div
              className="flex items-center gap-2 px-4 py-3 border-b border-gray-200"
              style={{ backgroundColor: "#FFF9F9" }}
            >
              <Factory size={14} style={{ color: PRIMARY }} />

              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: PRIMARY }}
              >
                Plant Details
              </p>
            </div>

            <div className="px-4 divide-y divide-gray-50">
              <DetailRow
                icon={<Factory size={13} />}
                label="Code"
                value={
                  <span
                    className="font-mono font-bold"
                    style={{ color: PRIMARY }}
                  >
                    {plant.code}
                  </span>
                }
              />

              <DetailRow
                icon={<Building2 size={13} />}
                label="Plant Name"
                value={plant.name}
              />

              <DetailRow
                icon={<Factory size={13} />}
                label="Short Name"
                value={plant.shortName}
              />

              <DetailRow
                icon={<Building2 size={13} />}
                label="Company"
                value={plant.company}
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
            style={{
              backgroundColor: PRIMARY,
              boxShadow: "0 4px 14px rgba(194,29,46,0.3)",
            }}
            asChild
          >
            <Link href={`/dashboard/plant/${plant.id}/edit`}>
              <Pencil size={14} />
              Edit
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PlantPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [viewPlant, setViewPlant] = useState<Plant | null>(null);

  const perPage = 7;

  const totalPages = Math.ceil(mockPlants.length / perPage);

  const paginated = mockPlants.slice(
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
                Plant Master
              </h1>

              <p className="text-sm mt-0.5" style={{ color: LGRAY }}>
                Manage all plant details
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
              <Link href="/dashboard/plant/create">
                <Plus size={15} />
                Add Plant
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
                  "Actions",
                  "Code",
                  "Name",
                  "Short Name",
                  "Company",
              
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-3 py-3 text-[12px] text-gray-600 bg-gray-100 font-bold uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <Factory
                      size={36}
                      className="mx-auto mb-3 text-gray-200"
                    />

                    <p className="text-sm font-medium text-gray-400">
                      No plants found
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((plant, index) => (
                  <tr
                    key={plant.id}
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                    }`}
                  >
                    {/* Actions */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-0.5">
                        <button
                          className="p-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                          onClick={() => setViewPlant(plant)}
                        >
                          <Eye size={17} style={{ color: "#3B6EF5" }} />
                        </button>

                        <button className="p-1 rounded-lg hover:bg-amber-50 transition-colors">
                          <Link href={`/dashboard/plant/${plant.id}/edit`}>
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
                                Delete Plant?
                              </AlertDialogTitle>

                              <AlertDialogDescription className="text-sm text-gray-500 leading-relaxed">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-gray-800">
                                  {plant.name}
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
                        {plant.code}
                      </span>
                    </td>

                    {/* Name */}
                    <td className="px-3 py-3">
                      <span className="font-semibold text-[12px] text-gray-800 truncate">
                        {plant.name}
                      </span>
                    </td>

                    {/* Short Name */}
                    <td className="px-3 py-3 text-[12px] text-gray-700">
                      {plant.shortName}
                    </td>

                    {/* Company */}
                    <td className="px-3 py-3 text-[12px] text-gray-700">
                      {plant.company}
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
              Total Plant{mockPlants.length !== 1 ? "s" : ""} :{" "}
              {mockPlants.length}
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

      {/* View Drawer */}
      {viewPlant && (
        <PlantViewDrawer
          plant={viewPlant}
          onClose={() => setViewPlant(null)}
        />
      )}
    </div>
  );
}