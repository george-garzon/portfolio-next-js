"use client";

import { useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon, Sun01Icon, Moon01Icon, SourceCodeIcon, NewsIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDark } from "@/app/components/portfolio/dark";
import { FlaskConical } from "lucide-react";

export default function FloatingNav() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const dark = useDark();
  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Theme still works for this visit. */ }
  }
  const links = [
    { href: "/", label: "Home", icon: <HugeiconsIcon icon={Home01Icon} size={19} /> },
    { href: "/projects", label: "Projects", icon: <HugeiconsIcon icon={SourceCodeIcon} size={19} /> },
    { href: "/blog", label: "Writing", icon: <HugeiconsIcon icon={NewsIcon} size={19} /> },
    { href: "/crafts", label: "Experiments", icon: <FlaskConical size={18} strokeWidth={1.6} /> },
  ];
  const widthAt = (index: number) => mouseX === null ? 44 : 44 + Math.max(0, 18 - Math.abs(mouseX - (10 + index * 48 + 22)) / 3);
  return <div className="pf-dock-wrap"><div className="pf-dock-blur" aria-hidden />
    <nav ref={ref} className="pf-dock" aria-label="Portfolio navigation" onMouseMove={e => setMouseX(e.clientX - (ref.current?.getBoundingClientRect().left ?? 0))} onMouseLeave={() => setMouseX(null)}>
      {links.map((link, index) => <div className="pf-dock-item" key={link.href} style={{ width: widthAt(index) }}><Link href={link.href} aria-label={link.label} aria-current={(link.href === "/" ? pathname === "/" : pathname.startsWith(link.href) || link.href === "/crafts" && pathname.startsWith("/experiments")) ? "page" : undefined}><span aria-hidden>{link.icon}</span><span className="pf-dock-tooltip">{link.label}</span></Link></div>)}
      <span className="pf-dock-divider" aria-hidden />
      <div className="pf-dock-item" style={{ width: 44 }}><button type="button" onClick={toggleTheme} aria-label={dark ? "Use light theme" : "Use dark theme"}><HugeiconsIcon icon={dark ? Sun01Icon : Moon01Icon} size={19} /><span className="pf-dock-tooltip">{dark ? "Light theme" : "Dark theme"}</span></button></div>
    </nav>
  </div>;
}
