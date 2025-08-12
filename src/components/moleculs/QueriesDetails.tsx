import type { Query } from "@/types";

type QueriesDetailsProps = {
  queries: Query[];
}

export default function QueriesDetails({ queries }: QueriesDetailsProps) {
  return (
    <div className="mt-3">
      <span className="font-medium text-muted-foreground block mb-1">
        Queries:
      </span>
      <div className="bg-muted p-2 rounded text-xs">
        <pre>{JSON.stringify(queries, null, 2)}</pre>
      </div>
    </div>
  );
}
