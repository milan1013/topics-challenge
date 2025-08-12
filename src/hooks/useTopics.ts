import { useEffect, useState } from "react";
import axios from "axios";
import type { Topic } from "@/types";
import { getVolumeRange } from "@/utils/topicUtils";

type UseTopicsReturn = {
  topics: Topic[];
  isLoading: boolean;
  error: string | null;
  minVolume: number;
  maxVolume: number;
  refetch: () => void;
}

/**
 * Custom hook for managing topics data and related calculations
 * @returns Object containing topics array, loading state, error state, min and max range, and refetch function
 */
export function useTopics(): UseTopicsReturn {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { minVolume, maxVolume } = getVolumeRange(topics);

  const fetchTopics = async () => {
    try {
      setIsLoading(true);
      setError(null); // Clear previous state
      const response = await axios.get("/topics.json");
      if (!response.headers["content-type"]?.includes("application/json")) {
        throw new Error("Expected JSON but got HTML");
      }
      const topicsData = response.data["topics"];
      setTopics(topicsData || []); // Handle undefined gracefully
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to fetch topics");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  return {
    topics,
    isLoading,
    error,
    minVolume,
    maxVolume,
    refetch: fetchTopics,
  };
}
