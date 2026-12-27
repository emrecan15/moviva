"use client";

import useMenu from "@/components/hooks/useMenu";
import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";
import MobileMenu from "./MobileMenu";

export default function Navbar({ onLoginClick, setView, auth }) {
  const menu = useMenu();

  return (
    <nav className="flex sticky z-50 top-0 w-full h-16 bg-navbarbg/80 backdrop-blur-md border-b-gray-100 ">
      <DesktopNavbar
        onLoginClick={onLoginClick}
        setView={setView}
        auth={auth}
      />
      <MobileNavbar onToggleMenu={menu.toggle} />
      <MobileMenu
        isOpen={menu.isOpen}
        onClose={menu.close}
        onLoginClick={onLoginClick}
        setView={setView}
        auth={auth}
      />
    </nav>
  );
}
