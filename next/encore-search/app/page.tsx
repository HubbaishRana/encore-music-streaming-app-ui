/*! Search · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreSearch.tsx and encore-search.ts in components/encore/.
// EncoreSearch starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreSearch from '@/components/encore/EncoreSearch';

export default function Page() {
  return (
    <main>
      <EncoreSearch />
    </main>
  );
}
