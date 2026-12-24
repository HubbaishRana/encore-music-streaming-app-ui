/*! Artist · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreArtist.tsx and encore-artist.ts in components/encore/.
// EncoreArtist starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreArtist from '@/components/encore/EncoreArtist';

export default function Page() {
  return (
    <main>
      <EncoreArtist />
    </main>
  );
}
