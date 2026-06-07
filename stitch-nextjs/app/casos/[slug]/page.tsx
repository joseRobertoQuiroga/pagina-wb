import { notFound } from "next/navigation";
import { cases } from "@/lib/cases-data";
import CaseDetail from "./CaseDetail";
import { use } from "react";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const cs = cases.find((c) => c.slug === slug);
  if (!cs) notFound();
  const currentIndex = cases.findIndex((c) => c.slug === slug);
  const nextCase = cases[(currentIndex + 1) % cases.length];
  return <CaseDetail cs={cs} nextCase={nextCase} />;
}
