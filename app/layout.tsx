import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import { ClientLayout } from '@/components/client-layout';

export const metadata: Metadata = {
  title: 'Ads Reward',
  description: 'Earn rewards by watching ads and using AI tools.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased min-h-screen">
        <ClientLayout>{children}</ClientLayout>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
