"use client";

import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface FieldProps extends Omit<React.ComponentProps<"input">, "onChange" | "id"> {
  label: string;
  onChange: (value: string) => void;
}

const inputStyle =
  "w-full h-[52px] px-3.5 pt-1 rounded-ui border-[1.5px] border-field bg-panel text-ink placeholder:text-mut";

export function Field({ label, onChange, className, ...props }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block mb-1 font-semibold">
        {label}
      </label>
      <input id={id} onChange={(e) => onChange(e.target.value)} className={cn(inputStyle, className)} {...props} />
    </div>
  );
}

export function PasswordField({ label, onChange, ...props }: FieldProps) {
  const id = useId();
  const [shown, setShown] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="block mb-1 font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          onChange={(e) => onChange(e.target.value)}
          className={cn(inputStyle, "pr-13")}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? "Hide password" : "Show password"}
          className="absolute right-1 top-1 size-11 flex items-center justify-center text-mut"
        >
          {shown ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>
  );
}
