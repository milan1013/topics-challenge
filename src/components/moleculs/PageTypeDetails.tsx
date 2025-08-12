import type { PageType } from "@/types";

type PageTypeDetailsProps = {
  pageType: PageType;
}

export default function PageTypeDetails({ pageType }: PageTypeDetailsProps) {
  return (
    <div className="mt-3">
      <span className="font-medium text-muted-foreground block mb-1">
        Page Type:
      </span>
      <div className="bg-muted p-2 rounded text-xs">
        {Object.entries(pageType).map(([type, volume]) => (
          <div key={type} className="flex justify-between">
            <strong>{type}:</strong>
            <span>{volume}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
