

import { apiFetch } from "./client";

// ─── Types ───────────────────────────────────────────────

export type Outward = {
  id: number;
  outCorrespondenceNo?: string;
  subject?: string;
  correspondenceTypeId?: number;
  correspondentId?: number;
  courierId?: number;
  companyId?: number;
  plantId?: number;
  outCorrespondenceDate?: string;
  sendDate?: string;
  remarks?: string;
  status?: number;
};

export type CreateOutwardPayload = {
  outCorrespondenceNo?: string;
  outCorrespondenceDate?: string;
  companyId?: number;
  plantId?: number;
  subject?: string;
  description?: string;
  correspondentId?: number;
  remarks?: string;
  attachment?: string;
  sendBy?: string;
  sendDate?: string;
  correspondenceTypeId?: number;
  specialNote?: string;
  courierId?: number;
  courierDocketNo?: string;
  courierDate?: string;
  status?: number;
};

export type UpdateOutwardPayload = {
  id?: number;
  outCorrespondenceNo?: string;
  outCorrespondenceDate?: string;
  companyId?: number;
  plantId?: number;
  subject?: string;
  description?: string;
  correspondentId?: number;
  remarks?: string;
  attachment?: string;
  sendBy?: string;
  sendDate?: string;
  correspondenceTypeId?: number;
  specialNote?: string;
  courierId?: number;
  courierDocketNo?: string;
  courierDate?: string;
  status?: number;
};

export type SearchOutwardPayload = {
  startAt: number;
  pageSize: number;
  sortBy?: string | null;
  sortDesc?: boolean;

  outCorrespondenceNo?: string;
  correspondenceType?: string;
  correspondenceTypeId?: number;

  status?: number;

  companyId?: number;
  plantId?: number;
  courierId?: number;
  correspondentId?: number;

  outCorrespondenceDate?: string;
  dateTo?: string;

  sendBy?: string;
};

// ─── Get All ─────────────────────────────────────────────

export async function getOutwardList() {
  return apiFetch<Outward[]>("/Outward/list", {
    method: "GET",
  });
}

// ─── Get By Id ───────────────────────────────────────────

export async function getOutwardById(id: number | string) {
  return apiFetch<Outward>(`/Outward/${id}`, {
    method: "GET",
  });
}

// ─── Create ──────────────────────────────────────────────

export async function createOutward(payload: CreateOutwardPayload) {
  return apiFetch<Outward>("/Outward/create", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── Update ──────────────────────────────────────────────

export async function updateOutward(
  id: number | string,
  payload: UpdateOutwardPayload
) {
  return apiFetch<Outward>(`/Outward/update/${id}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── Update Status ───────────────────────────────────────

export async function updateOutwardStatus(
  id: number | string
) {
  return apiFetch(`/Outward/updateStatus/${id}`, {
    method: "POST",
    body: JSON.stringify({ id }),
  });
}

// ─── Search ──────────────────────────────────────────────

export async function searchOutward(
  payload: SearchOutwardPayload
) {
  return apiFetch<any>("/Outward/search", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}