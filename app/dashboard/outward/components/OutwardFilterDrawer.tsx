// components/OutwardFilterDrawer.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { X, Filter, RotateCcw } from "lucide-react";
import { ApiSelect } from "@/components/ui/ApiSelect";
import { getCompanyList } from "@/lib/api/company";
import { getPlantList } from "@/lib/api/plant";
import { getCourierList } from "@/lib/api/courier";
import { getCorrespondenceTypeList } from "@/lib/api/correspondenceType";
import { getCorrespondentList } from "@/lib/api/correspondent";

const fetchCompanies = () => getCompanyList();
const fetchPlants = () => getPlantList();
const fetchCouriers = () => getCourierList();
const fetchCorrespondenceTypes = () => getCorrespondenceTypeList();
const fetchCorrespondents = () => getCorrespondentList();

const PRIMARY = "#C21D2E";
const LGRAY = "#AAAAAD";

interface Filters {
  outCorrespondenceNo: string;
  type: string;
  status: string;
  companyId: string;
  plantId: string;
  courierId: string;
  correspondenceTypeId: string;
  correspondentId: string;
  outCorrespondenceDate: string;
  dateTo: string;
  sendBy: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  filters: any;
  setFilters: (f: any) => void;
}

function FilterLabel({ children }: { children: React.ReactNode }) {
  return (
    <Label className="text-xs font-semibold text-gray-600">{children}</Label>
  );
}

function StyledInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full h-10 rounded-lg border border-gray-200 bg-gray-50 text-sm px-3 focus:outline-none focus:ring-1 focus:bg-white text-gray-700 placeholder:text-gray-300"
      style={{ "--tw-ring-color": PRIMARY } as React.CSSProperties}
    />
  );
}

const emptyLocal: Filters = {
  outCorrespondenceNo: "",
  type: "",
  status: "",
  companyId: "",
  plantId: "",
  courierId: "",
  correspondenceTypeId: "",
  correspondentId: "",
  outCorrespondenceDate: "",
  dateTo: "",
  sendBy: "",
};

export default function OutwardFilterDrawer({
  open,
  onClose,
  filters,
  setFilters,
}: Props) {
  const [local, setLocal] = useState<Filters>(emptyLocal);

  const set = (field: keyof Filters) => (val: string) =>
    setLocal((prev) => ({ ...prev, [field]: val }));

  const handleApply = () => {
    setFilters({
      outCorrespondenceNo: local.outCorrespondenceNo,
      type: local.type,
      status: local.status,
      companyId: local.companyId ? Number(local.companyId) : undefined,
      plantId: local.plantId ? Number(local.plantId) : undefined,
      courierId: local.courierId ? Number(local.courierId) : undefined,
      correspondenceTypeId: local.correspondenceTypeId
        ? Number(local.correspondenceTypeId)
        : undefined,
      correspondentId: local.correspondentId
        ? Number(local.correspondentId)
        : undefined,
      outCorrespondenceDate: local.outCorrespondenceDate || undefined,
      dateTo: local.dateTo || undefined,
      sendBy: local.sendBy || undefined,
    });
    onClose();
  };

  const handleReset = () => {
    setLocal(emptyLocal);
    setFilters({ outCorrespondenceNo: "", type: "", status: "" });
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-screen w-[380px] z-50 bg-white flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Filter size={16} style={{ color: PRIMARY }} />
            <h2 className="font-bold text-gray-800 text-sm">
              Filter Documents
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={16} className="text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Doc No */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Doc No</FilterLabel>
            <StyledInput
              placeholder="Search doc no"
              value={local.outCorrespondenceNo}
              onChange={(e) => set("outCorrespondenceNo")(e.target.value)}
            />
          </div>

          {/* Correspondence Type */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Correspondence Type</FilterLabel>
            <ApiSelect
              apiFn={fetchCorrespondenceTypes}
              mapOption={(ct) => ({
                label: ct.correspondenceTypeName ?? "",
                value: String(ct.id),
              })}
              placeholder="All types"
              value={local.correspondenceTypeId}
              onChange={set("correspondenceTypeId")}
            />
          </div>

          {/* Plant */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Plant / Project</FilterLabel>
            <ApiSelect
              apiFn={fetchPlants}
              mapOption={(p) => ({ label: p.name, value: String(p.id) })}
              placeholder="All plants"
              value={local.plantId}
              onChange={set("plantId")}
            />
          </div>

          {/* Send To (Correspondent) */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Send To</FilterLabel>
            <ApiSelect
              apiFn={fetchCorrespondents}
              mapOption={(p) => ({
                label: p.correspondentName,
                value: String(p.id),
              })}
              placeholder="All correspondents"
              value={local.correspondentId}
              onChange={set("correspondentId")}
            />
          </div>

          {/* Send By */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Send By</FilterLabel>
            <StyledInput
              placeholder="Search send by"
              value={local.sendBy}
              onChange={(e) => set("sendBy")(e.target.value)}
            />
          </div>

          {/* Courier */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Courier</FilterLabel>
            <ApiSelect
              apiFn={fetchCouriers}
              mapOption={(c) => ({
                label: c.courierName,
                value: String(c.courierId),
              })}
              placeholder="All couriers"
              value={local.courierId}
              onChange={set("courierId")}
            />
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Status</FilterLabel>
            <div className="flex flex-wrap gap-2">
              {["", "Pending", "In Process", "Closed"].map((s) => (
                <button
                  key={s}
                  onClick={() => set("status")(s)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors"
                  style={
                    local.status === s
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
                  {s === "" ? "All" : s}
                </button>
              ))}
            </div>
          </div>

          {/* Correspondence Date */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Correspondence Date</FilterLabel>
            <div className="grid grid-cols-2 gap-2">
              <StyledInput
                type="date"
                value={local.outCorrespondenceDate}
                onChange={(e) => set("outCorrespondenceDate")(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-200 flex gap-2">
          <Button
            variant="outline"
            className="flex-1 h-10 text-sm font-medium text-gray-600 gap-1.5"
            onClick={handleReset}
          >
            <RotateCcw size={14} />
            Reset
          </Button>
          <Button
            className="flex-1 h-10 text-sm font-semibold text-white gap-1.5"
            style={{
              backgroundColor: PRIMARY,
              boxShadow: "0 3px 12px rgba(194,29,46,0.25)",
            }}
            onClick={handleApply}
          >
            <Filter size={14} />
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
}