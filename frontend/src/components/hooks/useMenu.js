import { useState } from "react";
import { usePathname } from "next/navigation";

export default function useMenu() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(null);

  if (openPath !== null && openPath !== pathname) {
    setOpenPath(null);
  }

  const isOpen = openPath !== null && openPath === pathname;
  const close = () => setOpenPath(null);
  const toggle = () =>
    setOpenPath((path) => (path === pathname ? null : pathname));

  return { isOpen, close, toggle };
}
