import CategoryView from "@/components/CategoryView";
import { getCategory } from "@/data/products";

export const metadata = { title: getCategory("combos").name };
export default function Page() { return <CategoryView id="combos" />; }
