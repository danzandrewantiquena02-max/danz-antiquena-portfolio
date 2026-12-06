import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";
import { PortfolioData } from "@/types/portfolio";

export async function getPortfolioData(): Promise<PortfolioData> {
  return DEFAULT_PORTFOLIO_DATA;
}
