import type { Metadata } from 'next';
import '../globals.css';
import ProtectedRoute from '../components/common/ProtectedRoute';

export const metadata: Metadata = {
  title: 'Casezo.in',
  description: 'Legal Practice Management Platform',
};

export default function AdvocateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedRoute redirectTo="/advocate-login" allowedRoles={['advocate']}>
      <main className="min-h-screen">{children}</main>
    </ProtectedRoute>
  );
}
