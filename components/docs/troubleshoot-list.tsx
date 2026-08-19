import { TroubleshootItem } from "@/components/docs/troubleshoot-item";
import type { TroubleshootEntry } from "@/lib/content/installation-content";

export function TroubleshootList({ items }: { items: TroubleshootEntry[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <TroubleshootItem key={item.error} {...item} />
      ))}
    </div>
  );
}
