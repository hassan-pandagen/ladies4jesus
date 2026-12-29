import { usePathname } from "next/navigation";

/**
 * `usePathname()`, with the homepage always "/". When Vercel re-renders the
 * homepage in the background, the server sees "/index" while the browser sees
 * "/", which breaks hydration for anything that compares the two.
 */
export function usePagePath() {
  const pathname = usePathname();
  return pathname === "/index" ? "/" : pathname;
}
