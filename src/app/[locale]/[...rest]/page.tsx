import { notFound } from 'next/navigation';

export const runtime = 'edge';

/** Any address no other page answers to, so the "not found" page keeps the header and the language. */
export default function UnknownPage() {
  notFound();
}
