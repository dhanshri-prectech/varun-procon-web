

import { apiFetch } from "./client";

export type Plant = {
  id: number;
  code: string;
  name: string;
  companyId: number;
  shortName: string;
  address1: string;
  address2: string;
  stateId: number;
  countryId: number;
  pincode: string;
  billingAddress1: string;
  billingAddress2: string;
  gstin: string;
  description: string;
  bStateId: number;
  bCountryId: number;
  bPincode: string;
  suppAccountId: number;
  custAccountId: number;
  city: string;
  bCity: string;
};

export async function getPlantList() {
  return apiFetch<Plant[]>("/Plant/list", {
    method: "GET",
  });
}