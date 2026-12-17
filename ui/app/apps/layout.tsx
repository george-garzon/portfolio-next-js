import PortfolioFrame from "@/app/components/portfolio/frame";

export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return <PortfolioFrame><div className="pf-app-content">{children}</div></PortfolioFrame>;
}
