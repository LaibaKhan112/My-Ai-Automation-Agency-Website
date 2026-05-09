

// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Usage example:
// cn('bg-black', condition && 'text-white', 'p-4')
// Merges classes intelligently, resolving Tailwind conflicts
