"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ChangeEvent, FocusEvent } from "react";

interface InputGroupProps {
  id: string;
  label: string;
  type?: string;
  value: string | number;
  placeholder?: string;
  error?: string | false;
  disabled?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
}

export function InputGroup({
  id,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  disabled = false,
}: InputGroupProps) {
  return (
    <div>
      <Label htmlFor={id} className="text-slate-200">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        className="bg-white/20 mt-2 text-white placeholder:text-slate-300 border-white/20 focus:border-white"
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}
