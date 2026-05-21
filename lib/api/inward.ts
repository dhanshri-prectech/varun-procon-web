// lib/api/inward.ts

import { apiFetch } from "./client";

export type Inward = {
  id: number;
  inwardNo?: string;
  subject?: string;
  correspondenceTypeId?: number;
  correspondentId?: number;
  courierId?: number;
  companyId?: number;
  plantId?: number;
  documentDate?: string;
  receivedDate?: string;
  remarks?: string;
  status?: string;
};
export type CreateInwardPayload = {
  inCorrespondenceNo?: string;
  inCorrespondenceDate?: string;
  correspondenceTypeId?: number;
  companyId?: number;
  plantId?: number;
  subject?: string;
  description?: string;
  senderCorrespondentId?: number;
  senderLetterNo?: string;
  recipientCorrespondentId?: number;
  receiveBy?: string;
  receiveDate?: string;
  courierId?: number;
  courierDocketNo?: string;
  courierDate?: string;
  remarks?: string;
  attachment?: string;
};

export type UpdateInwardPayload = {
  id?: number;                    
  inCorrespondenceNo?: string; 
  inCorrespondenceDate?: string;
  correspondenceTypeId?: number;
  companyId?: number;
  plantId?: number;
  subject?: string;
  description?: string;
  senderCorrespondentId?: number;
  senderLetterNo?: string;
  recipientCorrespondentId?: number;
  receiveBy?: string;
  receiveDate?: string;
  courierId?: number;
  courierDocketNo?: string;
  courierDate?: string;
  remarks?: string;
  attachment?: string;
};

export type SearchInwardPayload = {
  startAt: number;
  pageSize: number;
  sortBy?: string | null;
  sortDesc?: boolean;
  inCorrespondenceNo?: string;
  correspondenceType?: string;
  correspondenceTypeId?: number;
  status?: string;
  companyId?: number;
  plantId?: number;
  courierId?: number;
  senderCorrespondentId?: number;
  inCorrespondenceDate?: string;
  dateTo?: string;
  receiveBy?: string;
};

// ─── Get All ─────────────────────────────────────────────

export async function getInwardList() {
  return apiFetch<Inward[]>("/Inward/list", {
    method: "GET",
  });
}

// ─── Get By Id ───────────────────────────────────────────

export async function getInwardById(id: number | string) {
  return apiFetch<Inward>(`/Inward/${id}`, {
    method: "GET",
  });
}

// ─── Create ──────────────────────────────────────────────

export async function createInward(payload: CreateInwardPayload) {
  return apiFetch<Inward>("/Inward/create", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── Update ──────────────────────────────────────────────

export async function updateInward(
  id: number | string,
  payload: UpdateInwardPayload
) {
  return apiFetch<Inward>(`/Inward/update/${id}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── Update Status ───────────────────────────────────────

export async function updateInwardStatus(
  id: number | string,
  
) {
  return apiFetch(`/Inward/updateStatus/${id}`, {
    method: "POST",
    body: JSON.stringify({ id }),
  });
}

// ─── Search ──────────────────────────────────────────────

export async function searchInward(payload: SearchInwardPayload) {
  return apiFetch<any>("/Inward/search", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}