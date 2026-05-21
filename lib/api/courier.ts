

import { apiFetch } from "./client";

export type Courier = {
  courierId: number;
  courierName: string;
  courierDocketNo: string;
  courierDate: string;
};

export async function getCourierList() {
  return apiFetch<Courier[]>("/Courier/list", {
    method: "GET",
  });
}