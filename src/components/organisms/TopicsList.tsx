import type { Topic } from "@/types";
import WordCloud from "./WordCloud";
import { Skeleton } from "@/components/ui/skeleton";
import { getFontSizeLevel, getTitleColor } from "@/utils/topicUtils";
import { useTopics } from "@/hooks/useTopics";
import { Button } from "../ui/button";

export default function TopicsList() {
  const { topics, isLoading, error, minVolume, maxVolume, refetch } =
    useTopics();

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center p-4 gap-2">
        <p className="text-red-500">Failed to load topics</p>
        <Button onClick={refetch} className="hover:cursor-pointer">
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div>
      {!isLoading && topics.length ? (
        <div className="flex flex-wrap justify-center items-center gap-4">
          {topics.map((topic: Topic) => {
            const fontSizeLevel = getFontSizeLevel(topic, minVolume, maxVolume);
            const titleColor = getTitleColor(topic);
            return (
              <WordCloud
                key={topic.id}
                topic={topic}
                titleColor={titleColor}
                fontSizeLevel={fontSizeLevel}
                className={`p-2 bg-secondary-foreground rounded-sm flex w-fit`}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap justify-center items-center gap-4 max-w-4xl">
          <Skeleton className="h-12 w-32 rounded-sm" />
          <Skeleton className="h-10 w-24 rounded-sm" />
          <Skeleton className="h-14 w-40 rounded-sm" />

          <Skeleton className="h-8 w-28 rounded-sm" />
          <Skeleton className="h-9 w-20 rounded-sm" />
          <Skeleton className="h-7 w-36 rounded-sm" />
          <Skeleton className="h-11 w-22 rounded-sm" />

          <Skeleton className="h-6 w-16 rounded-sm" />
          <Skeleton className="h-5 w-18 rounded-sm" />
          <Skeleton className="h-6 w-14 rounded-sm" />
          <Skeleton className="h-7 w-26 rounded-sm" />
          <Skeleton className="h-5 w-20 rounded-sm" />

          <Skeleton className="h-13 w-35 rounded-sm" />
          <Skeleton className="h-8 w-30 rounded-sm" />
          <Skeleton className="h-6 w-12 rounded-sm" />
        </div>
      )}
    </div>
  );
}
