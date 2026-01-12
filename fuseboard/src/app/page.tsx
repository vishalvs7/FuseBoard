// src/app/page.tsx - Make sure it's EXACTLY this
import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/marketing');  // NO parentheses in URL!
  return null;
}