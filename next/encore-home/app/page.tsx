/*! Home · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreHome.tsx and encore-home.ts in components/encore/.
// EncoreHome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreHome from '@/components/encore/EncoreHome';

export default function Page() {
  return (
    <main>
      <EncoreHome />
    </main>
  );
}
