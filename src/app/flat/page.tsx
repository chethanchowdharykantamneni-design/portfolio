import type { Metadata } from "next";
import Home from "@/components/Home";

export const metadata: Metadata = {
  title: "Laid flat",
  description: "The same portfolio without the folding paper animation: quicker to load and easier to read.",
  alternates: { canonical: "/flat" },
};

export default function FlatPage() {
  return <Home flat />;
}
