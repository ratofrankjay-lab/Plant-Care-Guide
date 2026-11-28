"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <h1 className="logo">Plant Care</h1>
      <div className="nav-links">
        <Link href="/" className={pathname === "/" ? "active" : ""}>
          Plants
        </Link>
        <Link href="/care" className={pathname === "/care" ? "active" : ""}>
          Care Tips
        </Link>
      </div>
    </nav>
  );
}