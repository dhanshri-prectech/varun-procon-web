

import { apiFetch } from "./client";

export type Company = {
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
};

export async function getCompanyList() {
  return apiFetch<Company[]>("/Company/list", {
    method: "GET",
  });
}