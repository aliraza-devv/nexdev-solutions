import { pageMetadata } from "@/lib/page-meta";
import CaseStudiesList from "./_components/CaseStudiesList";

export const metadata = pageMetadata("/case-studies");

export default function CaseStudiesPage() {
  return <CaseStudiesList />;
}
