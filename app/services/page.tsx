import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { ServicesIndex } from "./index";

export const metadata: Metadata = { title: "Services", alternates: { canonical: "/services" } };

export default function Services() {
  return <>
    <main id="main" tabIndex={-1}><ServicesIndex standalone /></main>
    <Footer />
  </>;
}
