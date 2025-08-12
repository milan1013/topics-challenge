import type { Sentiment } from "@/types";

type SentimentDetailsProps = {
  sentiment: Sentiment;
}

export default function SentimentDetails({ sentiment }: SentimentDetailsProps) {
  return (
    <div className="mt-3">
      <span className="font-medium text-muted-foreground block mb-1">
        Sentiment Details:
      </span>
      <div className="bg-muted p-2 rounded text-xs space-y-1">
        {Object.entries(sentiment).map(([key, value]) => (
          <div key={key} className="flex justify-between">
            <strong>{key}:</strong>
            <span>{String(value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
