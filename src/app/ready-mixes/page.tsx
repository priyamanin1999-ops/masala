import CategoryView from "@/components/CategoryView";
import { getCategory } from "@/data/products";

export const metadata = { title: getCategory("ready-mixes").name };
export default function Page() { return <CategoryView id="ready-mixes" />; }
