import { describe, expect, it } from "vitest";
import { ENV } from "./_core/env";

describe("TMDB API Credentials Validation", () => {
  it("should have TMDB credentials configured", async () => {
    expect(ENV.tmdbApiKey).toBeDefined();
    expect(ENV.tmdbReadAccessToken).toBeDefined();
    expect(ENV.tmdbApiKey).not.toBe("");
    expect(ENV.tmdbReadAccessToken).not.toBe("");
  });

  it("should be able to call TMDB API with Bearer Token", async () => {
    if (!ENV.tmdbReadAccessToken) {
      console.warn("TMDB_READ_ACCESS_TOKEN not configured, skipping API test");
      return;
    }

    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/movie/550",
        {
          headers: {
            Authorization: `Bearer ${ENV.tmdbReadAccessToken}`,
          },
        }
      );
      expect(response.ok).toBe(true);
      const data = await response.json();
      expect(data.id).toBeDefined();
      expect(data.title).toBeDefined();
    } catch (error) {
      console.error("TMDB API test failed:", error);
      throw error;
    }
  });
});
