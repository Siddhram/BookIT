"use client";

import { useState } from "react";

interface FilterChipsProps {
  options: string[];
  onChange?: (value: string) => void;
}

export default function FilterChips({ options, onChange }: FilterChipsProps) {
  const [active, setActive] = useState(options[0] ?? "All");

  const onSelect = (opt: string) => {
    setActive(opt);
    onChange?.(opt);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const selected = opt === active;
        return (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`px-3 py-1.5 rounded-full border text-sm transition-all ${
              selected
                ? "border-primary-600 bg-primary-50 text-primary-700"
                : "border-gray-200 bg-white hover:border-primary-300"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
