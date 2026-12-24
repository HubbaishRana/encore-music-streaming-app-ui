/*! Lyrics · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreLyrics.tsx and encore-lyrics.ts in components/encore/.
// EncoreLyrics starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreLyrics from '@/components/encore/EncoreLyrics';

export default function Page() {
  return (
    <main>
      <EncoreLyrics />
    </main>
  );
}
