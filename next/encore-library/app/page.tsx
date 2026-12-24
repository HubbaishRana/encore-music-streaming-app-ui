/*! Library · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreLibrary.tsx and encore-library.ts in components/encore/.
// EncoreLibrary starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreLibrary from '@/components/encore/EncoreLibrary';

export default function Page() {
  return (
    <main>
      <EncoreLibrary />
    </main>
  );
}
