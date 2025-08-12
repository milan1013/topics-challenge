import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import axios from "axios";
import { useTopics } from "./useTopics";
import type { Topic } from "@/types";

// Mock axios completely
vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
  },
}));
const mockedAxios = vi.mocked(axios, true);

// Mock the topicUtils module
vi.mock("@/utils/topicUtils", () => ({
  getVolumeRange: vi.fn((topics: Topic[]) => {
    if (!topics || topics.length === 0) {
      return { minVolume: 0, maxVolume: 0 };
    }
    const volumes = topics.map(topic => topic.volume);
    return {
      minVolume: Math.min(...volumes),
      maxVolume: Math.max(...volumes),
    };
  }),
}));

// Mock data
const mockTopicsData = {
  topics: [
    {
      id: "1",
      label: "Test Topic 1",
      volume: 100,
      type: "topic",
      sentiment: { positive: 50, neutral: 30, negative: 20 },
      sentimentScore: 65,
      burst: 1.2,
      days: [
        { date: "2024-01-01", volume: 50 },
        { date: "2024-01-02", volume: 50 },
      ],
      pageType: {
        blog: 10,
        facebook: 20,
        forum: 15,
        general: 5,
        image: 0,
        news: 25,
        review: 5,
        twitter: 15,
        video: 5,
      },
      queries: [
        { id: 1, name: "Query 1", volume: 60 },
        { id: 2, name: "Query 2", volume: 40 },
      ],
    },
    {
      id: "2",
      label: "Test Topic 2",
      volume: 200,
      type: "topic",
      sentiment: { positive: 30, neutral: 40, negative: 30 },
      sentimentScore: 45,
      burst: 0.8,
      days: [
        { date: "2024-01-01", volume: 100 },
        { date: "2024-01-02", volume: 100 },
      ],
      pageType: {
        blog: 20,
        facebook: 30,
        forum: 25,
        general: 10,
        image: 5,
        news: 35,
        review: 10,
        twitter: 25,
        video: 10,
      },
      queries: [
        { id: 3, name: "Query 3", volume: 120 },
        { id: 4, name: "Query 4", volume: 80 },
      ],
    },
  ],
};

describe("useTopics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset console.error mock
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should return initial state correctly", () => {
    // Mock a pending promise to prevent the effect from resolving immediately
    mockedAxios.get.mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useTopics());

    expect(result.current.topics).toEqual([]);
    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe(null);
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
    expect(typeof result.current.refetch).toBe("function");
  });

  it("should fetch topics successfully", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: mockTopicsData,
      headers: { "content-type": "application/json" },
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual(mockTopicsData.topics);
    expect(result.current.error).toBe(null);
    expect(result.current.minVolume).toBe(100);
    expect(result.current.maxVolume).toBe(200);
    expect(mockedAxios.get).toHaveBeenCalledWith("/topics.json");
    expect(mockedAxios.get).toHaveBeenCalledTimes(1);
  });

  it("should handle empty topics array", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: { topics: [] },
      headers: { "content-type": "application/json" },
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe(null);
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
  });

  it("should handle network errors", async () => {
    const networkError = new Error("Network Error");
    mockedAxios.get.mockRejectedValueOnce(networkError);

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe("Network Error");
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
    expect(console.error).toHaveBeenCalledWith(networkError);
  });

  it("should handle non-Error objects in catch block", async () => {
    const stringError = "String error";
    mockedAxios.get.mockRejectedValueOnce(stringError);

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe("Failed to fetch topics");
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
    expect(console.error).toHaveBeenCalledWith(stringError);
  });

  it("should reset error state on retry using refetch", async () => {
    const networkError = new Error("Network Error");

    // First call fails
    mockedAxios.get.mockRejectedValueOnce(networkError);
    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe("Network Error");
    expect(result.current.topics).toEqual([]);

    // Second call succeeds
    mockedAxios.get.mockResolvedValueOnce({
      data: mockTopicsData,
      headers: { "content-type": "application/json" },
    });

    // Call refetch to retry
    result.current.refetch();

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe(null);
    });

    expect(result.current.topics).toEqual(mockTopicsData.topics);
  });

  it("should call axios with correct endpoint", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: mockTopicsData,
      headers: { "content-type": "application/json" },
    });

    renderHook(() => useTopics());

    await waitFor(() => {
      expect(mockedAxios.get).toHaveBeenCalledWith("/topics.json");
    });
  });

  it("should handle malformed response data", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: { wrongKey: [] }, // Missing 'topics' key
      headers: { "content-type": "application/json" },
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe(null);
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
  });

  it("should calculate volume range correctly with single topic", async () => {
    const singleTopicData = {
      topics: [mockTopicsData.topics[0]],
    };

    mockedAxios.get.mockResolvedValueOnce({
      data: singleTopicData,
      headers: { "content-type": "application/json" },
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.minVolume).toBe(100);
    expect(result.current.maxVolume).toBe(100);
  });

  it("should maintain loading state during fetch", async () => {
    type MockResponse = {
      data: typeof mockTopicsData;
      headers: { "content-type": string };
    };

    let resolvePromise: ((value: MockResponse) => void) | undefined;
    const promise = new Promise<MockResponse>(resolve => {
      resolvePromise = resolve;
    });

    mockedAxios.get.mockReturnValue(promise);

    const { result } = renderHook(() => useTopics());

    // Should be loading initially
    expect(result.current.isLoading).toBe(true);
    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe(null);

    // Resolve the promise
    resolvePromise!({
      data: mockTopicsData,
      headers: { "content-type": "application/json" },
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.topics).toEqual(mockTopicsData.topics);
    });
  });

  it("should handle incorrect content-type response", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: mockTopicsData,
      headers: { "content-type": "text/html" }, // Wrong content type
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe("Expected JSON but got HTML");
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
    expect(console.error).toHaveBeenCalled();
  });

  it("should handle missing content-type header", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: mockTopicsData,
      headers: {}, // No content-type header
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.topics).toEqual([]);
    expect(result.current.error).toBe("Expected JSON but got HTML");
    expect(result.current.minVolume).toBe(0);
    expect(result.current.maxVolume).toBe(0);
    expect(console.error).toHaveBeenCalled();
  });

  it("should provide refetch function", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: mockTopicsData,
      headers: { "content-type": "application/json" },
    });

    const { result } = renderHook(() => useTopics());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(typeof result.current.refetch).toBe("function");

    // Test refetch functionality
    mockedAxios.get.mockResolvedValueOnce({
      data: { topics: [] },
      headers: { "content-type": "application/json" },
    });

    result.current.refetch();

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.topics).toEqual([]);
    });

    expect(mockedAxios.get).toHaveBeenCalledTimes(2);
  });
});
