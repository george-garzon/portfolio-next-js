import { areal, mono } from "./font-faces";
import PortfolioShell from "./shell";

export default function PortfolioFrame({ children }: { children: React.ReactNode }) {
  return <PortfolioShell className={`${areal.variable} ${mono.variable}`}>{children}</PortfolioShell>;
}
