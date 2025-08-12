import type { Sentiment } from "./sentiment";
import type { DayData } from "./dayData";
import type { PageType } from "./pageType";
import type { Query } from "./query";

export type Topic = {
  id: string;
  label: string;
  volume: number;
  type: string;
  sentiment: Sentiment;
  sentimentScore: number;
  burst: number;
  days: DayData[];
  pageType: PageType;
  queries: Query[];
};

export type TopicsData = {
  topics: Topic[];
};
