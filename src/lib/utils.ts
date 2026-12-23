import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Without this, tailwind-merge reads our sizes (text-body) as colours and drops them.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["nav", "note", "body", "lead", "head", "title"], radius: ["ui"] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
