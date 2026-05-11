import { describe, expect, it } from "vitest";

describe("TMDB API Integration", () => {
  it("should fetch popular movies from TMDB", async () => {
    const apiKey = process.env.TMDB_API_KEY;
    const token = process.env.TMDB_READ_ACCESS_TOKEN;

    expect(apiKey).toBeDefined();
    expect(token).toBeDefined();

    // Test with API Key
    const url = new URL("https://api.themoviedb.org/3/movie/popular");
    url.searchParams.set("api_key", apiKey!);
    url.searchParams.set("language", "pt-BR");
    url.searchParams.set("page", "1");

    const response = await fetch(url.toString());
    expect(response.ok).toBe(true);

    const data = await response.json();
    expect(data).toHaveProperty("results");
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);

    const movie = data.results[0];
    expect(movie).toHaveProperty("id");
    expect(movie).toHaveProperty("title");
    expect(movie).toHaveProperty("poster_path");
    expect(movie).toHaveProperty("vote_average");
  });

  it("should fetch trending movies from TMDB with Bearer Token", async () => {
    const token = process.env.TMDB_READ_ACCESS_TOKEN;

    expect(token).toBeDefined();

    const response = await fetch("https://api.themoviedb.org/3/trending/movie/week", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });

    expect(response.ok).toBe(true);

    const data = await response.json();
    expect(data).toHaveProperty("results");
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBeGreaterThan(0);
  });

  it("should search movies by genre from TMDB", async () => {
    const apiKey = process.env.TMDB_API_KEY;

    expect(apiKey).toBeDefined();

    // Genre ID 28 = Action
    const url = new URL("https://api.themoviedb.org/3/discover/movie");
    url.searchParams.set("api_key", apiKey!);
    url.searchParams.set("with_genres", "28");
    url.searchParams.set("language", "pt-BR");
    url.searchParams.set("sort_by", "popularity.desc");
    url.searchParams.set("page", "1");

    const response = await fetch(url.toString());
    expect(response.ok).toBe(true);

    const data = await response.json();
    expect(data).toHaveProperty("results");
    expect(Array.isArray(data.results)).toBe(true);
  });
});
