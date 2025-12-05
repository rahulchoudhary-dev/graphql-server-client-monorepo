"use client";

import { FC } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  label?: string;
  placeholder?: string;
  value: string | undefined;
  onChange: (value: string) => void;
  options: Option[];
  className?: string;
}

export const CustomSelect: FC<CustomSelectProps> = ({
  label,
  placeholder = "Select an option",
  value,
  onChange,
  options,
  className,
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <p className="text-sm font-medium text-white">{label}</p>}

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          className={className ?? "w-full cursor-pointer text-white"}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            {label && <SelectLabel>{label}</SelectLabel>}
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};
