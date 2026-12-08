import { pageMetadata } from "@/lib/page-meta";
import BookCall from "./BookCall";

export const metadata = pageMetadata("/book-call");

export default function BookCallPage() {
  return <BookCall />;
}
