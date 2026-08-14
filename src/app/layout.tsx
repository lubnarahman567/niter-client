import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import DashboardFab from "@/components/DashboardFab";
export const metadata: Metadata = {
  title: 'NITER Alumni Connect',
  description: 'Connecting students and alumni',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Toaster />
        {children}
           <DashboardFab />
      </body>
    </html>
  );
}
