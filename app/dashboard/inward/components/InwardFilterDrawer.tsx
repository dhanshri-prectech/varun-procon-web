// components/InwardFilterDrawer.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  inCorrespondenceNo: string;
  type: string;
  status: string;
  // extended filter fields
  companyId: string;
  plantId: string;
  courierId: string;
  correspondenceTypeId: string;
  senderCorrespondentId: string;
  inCorrespondenceDate: string;
  dateTo: string;
  receiveBy: string;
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

const emptyLocal: Filters = {
  inCorrespondenceNo: "",
  type: "",
  status: "",
  companyId: "",
  plantId: "",
  courierId: "",
  correspondenceTypeId: "",
  senderCorrespondentId: "",
  inCorrespondenceDate: "",
  dateTo: "",
  receiveBy: "",
};

export default function InwardFilterDrawer({
  open,
  onClose,
  filters,
  setFilters,
}: Props) {
  // Local draft — only applied on "Apply Filters" click
  const [local, setLocal] = useState<Filters>(emptyLocal);

  const set = (field: keyof Filters) => (val: string) =>
    setLocal((prev) => ({ ...prev, [field]: val }));

  const handleApply = () => {
    setFilters({
      inCorrespondenceNo: local.inCorrespondenceNo,
      type: local.type,
      status: local.status,
      companyId: local.companyId ? Number(local.companyId) : undefined,
      plantId: local.plantId ? Number(local.plantId) : undefined,
      courierId: local.courierId ? Number(local.courierId) : undefined,
      correspondenceTypeId: local.correspondenceTypeId
        ? Number(local.correspondenceTypeId)
        : undefined,
      senderCorrespondentId: local.senderCorrespondentId
        ? Number(local.senderCorrespondentId)
        : undefined,
      inCorrespondenceDate: local.inCorrespondenceDate || undefined,
      dateTo: local.dateTo || undefined,
      receiveBy: local.receiveBy || undefined,
    });
    onClose();
  };

  const handleReset = () => {
    setLocal(emptyLocal);
    setFilters({ inCorrespondenceNo: "", type: "", status: "" });
    // onClose();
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
          {/* Search */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Doc No</FilterLabel>
            <StyledInput
              placeholder="Search doc no"
              value={local.inCorrespondenceNo}
              onChange={(e) => set("inCorrespondenceNo")(e.target.value)}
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

          {/* Send By */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Send By</FilterLabel>
            <ApiSelect
              apiFn={fetchCorrespondents}
              mapOption={(p) => ({
                label: p.correspondentName,
                value: String(p.id),
              })}
              placeholder="All correspondents"
              value={local.senderCorrespondentId}
              onChange={set("senderCorrespondentId")}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Receive By</FilterLabel>
            <StyledInput
              placeholder="Search receive by"
              value={local.receiveBy}
              onChange={(e) => set("receiveBy")(e.target.value)}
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
              {["", "Delivered", "Received", "Replied"].map((s) => (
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

          {/* Date Range */}
          <div className="flex flex-col gap-1.5">
            <FilterLabel>Correspondence Date</FilterLabel>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <StyledInput
                  type="date"
                  value={local.inCorrespondenceDate}
                  onChange={(e) => set("inCorrespondenceDate")(e.target.value)}
                />
              </div>
              {/* <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400">To</span>
                <StyledInput
                  type="date"
                  value={local.dateTo}
                  onChange={(e) => set("dateTo")(e.target.value)}
                />
              </div> */}
            </div>
          </div>
        </div>

        {/* Footer — actions */}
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
