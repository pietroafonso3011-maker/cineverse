import { describe, expect, it } from "vitest";

describe("OMDb API Integration", () => {
  it("should fetch movie by ID from OMDb", async () => {
    const apiKey = process.env.OMDB_API_KEY;
    expect(apiKey).toBeDefined();

    // Test with a popular movie (The Shawshank Redemption)
    const url = new URL("https://www.omdbapi.com/");
    url.searchParams.set("i", "tt0111161");
    url.searchParams.set("apikey", apiKey!);

    const response = await fetch(url.toString());
    expect(response.ok).toBe(true);

    const data = await response.json();
    expect(data.Response).toBe("True");
    expect(data).toHaveProperty("Title");
    expect(data).toHaveProperty("Year");
    expect(data).toHaveProperty("Poster");
    expect(data).toHaveProperty("imdbID");
    expect(data.Title).toBe("The Shawshank Redemption");
  });

  it("should search movies by title from OMDb", async () => {
    const apiKey = process.env.OMDB_API_KEY;
    expect(apiKey).toBeDefined();

    const url = new URL("https://www.omdbapi.com/");
    url.searchParams.set("s", "Inception");
    url.searchParams.set("apikey", apiKey!);

    const response = await fetch(url.toString());
    expect(response.ok).toBe(true);

    const data = await response.json();
    expect(data.Response).toBe("True");
    expect(data).toHaveProperty("Search");
    expect(Array.isArray(data.Search)).toBe(true);
    expect(data.Search.length).toBeGreaterThan(0);

    const movie = data.Search[0];
    expect(movie).toHaveProperty("Title");
    expect(movie).toHaveProperty("Year");
    expect(movie).toHaveProperty("imdbID");
    expect(movie).toHaveProperty("Poster");
  });

  it("should fetch multiple popular movies", async () => {
    const apiKey = process.env.OMDB_API_KEY;
    expect(apiKey).toBeDefined();

    const popularMovies = [
      "tt0111161", // The Shawshank Redemption
      "tt0068646", // The Godfather
      "tt0071562", // The Godfather Part II
      "tt0468569", // The Dark Knight
      "tt0050083", // 12 Angry Men
    ];

    // Just test a couple of movies to avoid timeout
    const testMovies = popularMovies.slice(0, 2);
    for (const imdbId of testMovies) {
      const url = new URL("https://www.omdbapi.com/");
      url.searchParams.set("i", imdbId);
      url.searchParams.set("apikey", apiKey!);

      const response = await fetch(url.toString());
      expect(response.ok).toBe(true);

      const data = await response.json();
      expect(data.Response).toBe("True");
      expect(data).toHaveProperty("Title");
    }
  });
});
