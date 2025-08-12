import type { Topic } from "@/types";

/**
 * Calculates the font size level based on topic volume relative to min/max range
 * @param topic - The topic object containing volume data
 * @param min - Minimum volume value in the dataset
 * @param max - Maximum volume value in the dataset
 * @returns Tailwind CSS text size class string
 */
export function getFontSizeLevel(
  topic: Topic,
  min: number,
  max: number
): string {
  const range = max - min;
  const step = range / 6;
  const level = Math.ceil((topic.volume - min) / step) || 1;
  return `text-${level}`;
}

/**
 * Determines the color class based on sentiment score
 * @param topic - The topic object containing sentiment score
 * @returns Tailwind CSS text color class string
 */
export function getTitleColor(topic: Topic): string {
  if (topic.sentimentScore > 60) {
    return "text-green-500";
  }
  if (topic.sentimentScore < 40) {
    return "text-red-500";
  }
  return "text-gray-500";
}

/**
 * Calculates min and max volume values from an array of topics
 * @param topics - Array of topic objects
 * @returns Object containing minVolume and maxVolume
 */
export function getVolumeRange(topics: Topic[]): {
  minVolume: number;
  maxVolume: number;
} {
  if (!topics || topics.length === 0) {
    return {
      minVolume: 0,
      maxVolume: 0,
    };
  }

  const volumes = topics.map((topic: Topic) => topic.volume);
  return {
    minVolume: Math.min(...volumes),
    maxVolume: Math.max(...volumes),
  };
}
