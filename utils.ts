import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getOptimizedImageUrl(url: string | undefined, width: number): string | undefined {
  if (!url) return url
  if (url.includes("moissanitesupply.net/cdn/shop/files/")) {
    return /([?&])width=\d+/.test(url)
      ? url.replace(/([?&])width=\d+/, `$1width=${width}`)
      : `${url}${url.includes("?") ? "&" : "?"}width=${width}`
  }
  return url
}
