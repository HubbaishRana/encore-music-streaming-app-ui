/*! Album · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncoreAlbum.tsx and encore-album.ts in components/encore/.
// EncoreAlbum starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncoreAlbum from '@/components/encore/EncoreAlbum';

export default function Page() {
  return (
    <main>
      <EncoreAlbum />
    </main>
  );
}
