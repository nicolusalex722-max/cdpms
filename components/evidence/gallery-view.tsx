// components/evidence/gallery-view.tsx

import { AttachmentCard, type EvidenceHandlers } from "./attachment-card";
import type { EvidenceItem } from "./types";

export function GalleryView({ items, ...handlers }: { items: EvidenceItem[] } & EvidenceHandlers) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((i) => (
        <AttachmentCard key={i.id} item={i} {...handlers} />
      ))}
    </div>
  );
}
