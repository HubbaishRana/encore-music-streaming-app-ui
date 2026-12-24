/*! Now playing · Next.js page · Motionmart · Encore pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put EncorePlayer.tsx and encore-player.ts in components/encore/.
// EncorePlayer starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import EncorePlayer from '@/components/encore/EncorePlayer';

export default function Page() {
  return (
    <main>
      <EncorePlayer />
    </main>
  );
}
