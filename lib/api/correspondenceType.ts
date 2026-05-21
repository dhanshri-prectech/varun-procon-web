
import { apiFetch } from "./client";

export type CorrespondenceType = {
  id: number;
  correspondenceTypeNo: string;
  correspondenceTypeName: string;
};

export async function getCorrespondenceTypeList() {
  return apiFetch<CorrespondenceType[]>(
    "/CorrespondenceType/correspondenceType",
    {
      method: "GET",
    }
  );
}