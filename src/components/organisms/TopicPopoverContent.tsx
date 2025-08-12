import type { Topic } from "@/types";
import TopicDetailsField from "../atoms/TopicDetailsField";
import SentimentDetails from "../moleculs/SentimentDetails";
import DaysDetails from "../moleculs/DaysDetails";
import PageTypeDetails from "../moleculs/PageTypeDetails";
import QueriesDetails from "../moleculs/QueriesDetails";

type TopicPopoverContentProps = {
  topic: Topic;
  titleColor?: string;
}

export default function TopicPopoverContent({
  topic,
  titleColor,
}: TopicPopoverContentProps) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-lg border-b pb-2">{topic.label}</h3>

      <div className="grid gap-2 text-sm">
        <TopicDetailsField label="ID" value={topic.id} />

        <TopicDetailsField
          label="Volume"
          value={topic.volume}
          valueClassName="font-semibold"
        />

        <TopicDetailsField label="Type" value={topic.type} />

        <TopicDetailsField
          label="Sentiment Score"
          value={topic.sentimentScore}
          valueClassName={`font-semibold ${titleColor}`}
        />

        <TopicDetailsField
          label="Burst"
          value={topic.burst}
          valueClassName="font-semibold"
        />

        {topic.sentiment && <SentimentDetails sentiment={topic.sentiment} />}

        {topic.days && Array.isArray(topic.days) && (
          <DaysDetails days={topic.days} />
        )}

        {topic.pageType && <PageTypeDetails pageType={topic.pageType} />}

        {topic.queries && <QueriesDetails queries={topic.queries} />}
      </div>
    </div>
  );
}
