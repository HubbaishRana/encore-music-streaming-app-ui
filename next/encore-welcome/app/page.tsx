/*! Welcome · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreWelcome.tsx and encore-welcome.ts in components/encore/.
// EncoreWelcome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreWelcome from '@/components/encore/EncoreWelcome';

export default function Page() {
  return (
    <main>
      <EncoreWelcome />
    </main>
  );
}
