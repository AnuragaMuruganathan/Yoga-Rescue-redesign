import { notFound } from "next/navigation";

// Unknown URLs inside a language render that language's not-found page
export default function CatchAll() {
  notFound();
}
