"use client";

import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  
} from "@/components/ui/select";

interface Option {
  label: string;
  value: string;
}

interface ApiSelectProps {
  apiFn: () => Promise<any[]>;
  mapOption: (item: any) => Option;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

const PRIMARY = "#C21D2E";

export function ApiSelect({
  apiFn,
  mapOption,
  placeholder = "Select...",
  value,
  onChange,
  disabled,
  className,
}: ApiSelectProps) {
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    apiFn()
      .then((data) => {
        if (!cancelled) setOptions(data.map(mapOption));
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [apiFn]);

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled || loading}>
      <SelectTrigger
        className={`w-full h-10 rounded-lg border-gray-200 bg-gray-50 text-sm focus:bg-white focus-visible:ring-1 placeholder:text-gray-300 ${className ?? ""}`}
        style={{ "--tw-ring-color": PRIMARY } as React.CSSProperties}
      >
        <SelectValue
          placeholder={loading ? "Loading..." : error ? error : placeholder}
        />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}