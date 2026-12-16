"use client";
import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
// Adapter for the reference TV's small routing interface.
export function useLocation(): [string, (path: string) => void] {
  const pathname = usePathname();
  const router = useRouter();
  const navigate = useCallback((path: string) => router.push(path), [router]);
  return [pathname, navigate];
}
