"use client";

import { useState } from "react";
import Button from "./Button";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
}

export default function SearchBar({ placeholder = "Search experiences, e.g. kayaking", onSearch }: SearchBarProps) {
  const [q, setQ] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQ(value);
    // Trigger search in real-time as user types
    onSearch?.(value.trim());
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(q.trim());
  };

  return (
    <form onSubmit={submit} className="w-full max-w-2xl">
      <div className="relative flex items-center">
        <input
          value={q}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full h-12 rounded-xl pl-12 pr-32 bg-white text-gray-900 placeholder:text-gray-500 border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent"
          aria-label="Search experiences"
        />
        <svg className="absolute left-4 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M18 10.5A7.5 7.5 0 113 10.5a7.5 7.5 0 0115 0z" />
        </svg>
        <div className="absolute right-1.5">
          <Button type="submit" size="md" className="px-5">Search</Button>
        </div>
      </div>
    </form>
  );
}
