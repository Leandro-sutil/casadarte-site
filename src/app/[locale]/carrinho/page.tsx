import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Carrinho", robots: { index: false, follow: true } };

export default function Page() {
  return <CartView />;
}
