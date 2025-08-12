import type { Topic } from "@/types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import TopicPopoverContent from "./TopicPopoverContent";

type WordCloudProps = {
  topic: Topic;
  className?: string;
  fontSizeLevel?: string;
  titleColor?: string;
}
export default function WordCloud({
  topic,
  fontSizeLevel,
  titleColor,
  className = "",
}: WordCloudProps) {
  return (
    <Popover>
      <PopoverTrigger asChild className={`hover:cursor-pointer ${className}`}>
        <p className={`${fontSizeLevel} ${titleColor}`}>{topic.label}</p>
      </PopoverTrigger>
      <PopoverContent className="w-80 max-h-96 overflow-y-auto">
        <TopicPopoverContent topic={topic} titleColor={titleColor} />
      </PopoverContent>
    </Popover>
  );
}
