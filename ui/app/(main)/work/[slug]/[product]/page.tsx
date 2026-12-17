import { notFound } from "next/navigation";
import WorkPage, { generateMetadata as workMetadata } from "../page";
const products: Record<string,string> = { labs:"megaship-labs",engine:"megaship-engine","scraper-admin":"scraper-admin-dashboard",expo:"megaship-expo-app" };
type Props = { params: Promise<{slug:string;product:string}> };
export function generateStaticParams() { return Object.keys(products).map(product=>({slug:"megaship",product})); }
export async function generateMetadata({params}:Props) { const p=await params;return p.slug === "megaship" && products[p.product] ? workMetadata({params:Promise.resolve({slug:products[p.product]})}) : {}; }
export default async function Page({params}:Props) { const p=await params;if(p.slug!=="megaship"||!products[p.product])notFound();return WorkPage({params:Promise.resolve({slug:products[p.product]})}); }
