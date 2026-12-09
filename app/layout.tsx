import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Student OS — Academic Life, Organized', description: 'All-in-one student productivity workspace' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
