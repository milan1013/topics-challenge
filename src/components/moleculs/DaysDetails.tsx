import type { DayData } from "@/types";

type DaysDetailsProps = {
  days: DayData[];
}

export default function DaysDetails({ days }: DaysDetailsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="mt-3">
      <span className="font-medium text-muted-foreground block mb-1">
        Days ({days.length}):
      </span>
      <div className="bg-muted p-2 rounded text-xs max-h-24 overflow-y-auto gap-1 flex flex-col">
        {days.map((day, index) => (
          <div key={index} className="flex justify-between">
            <strong>{formatDate(day.date)}:</strong>
            <span>{day.volume}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
