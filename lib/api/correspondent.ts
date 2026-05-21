

import { apiFetch } from "./client";

export type Correspondent = {
  id: number;
  correspondentCode: string;
  correspondentName: string;
  isSender: boolean;
  isReceiver: boolean;
};

export async function getCorrespondentList() {
  return apiFetch<Correspondent[]>("/Correspondent/list", {
    method: "GET",
  });
}