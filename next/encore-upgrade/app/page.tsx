/*! Go Premium · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreUpgrade.tsx and encore-upgrade.ts in components/encore/.
// EncoreUpgrade starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreUpgrade from '@/components/encore/EncoreUpgrade';

export default function Page() {
  return (
    <main>
      <EncoreUpgrade />
    </main>
  );
}
