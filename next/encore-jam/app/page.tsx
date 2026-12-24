/*! Listen together · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreJam.tsx and encore-jam.ts in components/encore/.
// EncoreJam starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreJam from '@/components/encore/EncoreJam';

export default function Page() {
  return (
    <main>
      <EncoreJam />
    </main>
  );
}
