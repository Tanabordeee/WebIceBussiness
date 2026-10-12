import { IconPhone, IconChat } from "./icons";
import { SITE, lineUrl } from "@/lib/site";

// Mobile-only bottom bar: about 92% of search impressions come from phones.
export default function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 p-2.5 backdrop-blur sm:hidden" style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}>
      <div className="flex gap-2">
        <a href={`tel:${SITE.phoneIntl}`} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-lg font-semibold text-white">
          <IconPhone size={22} />
          โทรสั่งน้ำแข็ง
        </a>
        {lineUrl && (
          <a href={lineUrl} target="_blank" rel="noopener" className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-brand text-lg font-semibold text-brand">
            <IconChat size={22} />
            LINE
          </a>
        )}
      </div>
    </div>
  );
}
