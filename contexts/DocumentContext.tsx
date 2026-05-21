"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface Document {
  id: string;
  name: string;
  type: "inward" | "outward";
  createdAt: Date;
  size: number;
}

interface DocumentContextType {
  documents: Document[];
  setDocuments: (docs: Document[]) => void;
  selectedDocument: Document | null;
  setSelectedDocument: (doc: Document | null) => void;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export function DocumentProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  return (
    <DocumentContext.Provider
      value={{ documents, setDocuments, selectedDocument, setSelectedDocument }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocumentContext() {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error("useDocumentContext must be used within DocumentProvider");
  }
  return context;
}
