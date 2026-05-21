"use client";

import { useState, useCallback } from "react";

export interface Document {
  id: string;
  name: string;
  type: "inward" | "outward";
  createdAt: Date;
  size: number;
}

export function useDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDocuments = useCallback(async (type?: "inward" | "outward") => {
    setIsLoading(true);
    setError(null);
    try {
      const query = type ? `?type=${type}` : "";
      const response = await fetch(`/api/documents${query}`);
      if (!response.ok) throw new Error("Failed to fetch documents");
      const data = await response.json();
      setDocuments(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { documents, isLoading, error, fetchDocuments };
}
