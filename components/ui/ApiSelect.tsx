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
  onClearError?: () => void
}

const PRIMARY = "#C21D2E";

export function ApiSelect({
  apiFn,
  mapOption,
  placeholder = "Select...",
  value,
  onChange,
  onClearError,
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
    <Select
  value={value}
  onValueChange={(val) => {
    onChange(val);

    // ✅ auto clear error
    onClearError?.();
  }}
  disabled={disabled || loading}
>
      <SelectTrigger
        className={`w-full h-10 rounded-lg border-gray-200 bg-gray-50 text-sm focus:bg-white focus-visible:ring-1 data-[placeholder]:text-gray-400 ${className ?? ""}`}
        style={{ "--tw-ring-color": PRIMARY } as React.CSSProperties}
      >
        <SelectValue
        className=""
          placeholder={loading ? "Loading..." : error ? error : placeholder}
        />
      </SelectTrigger>
      <SelectContent  className={` rounded-lg border-gray-200 bg-gray-50 text-sm`}>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

//#EEF0F2