import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Movies API", () => {
  it("should fetch featured movies from OMDb", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.movies.featured();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    
    const movie = result[0];
    expect(movie).toHaveProperty("id");
    expect(movie).toHaveProperty("title");
    expect(movie).toHaveProperty("year");
    expect(movie).toHaveProperty("thumbnail");
    expect(movie).toHaveProperty("streamUrl");
    expect(movie).toHaveProperty("rating");
    expect(movie).toHaveProperty("genre");
  }, { timeout: 15000 });

  it("should list movies with pagination", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.movies.list({ page: 1 });

    expect(result).toHaveProperty("movies");
    expect(result).toHaveProperty("total");
    expect(result).toHaveProperty("page");
    expect(result).toHaveProperty("pages");
    expect(Array.isArray(result.movies)).toBe(true);
    expect(result.movies.length).toBeGreaterThan(0);
  }, { timeout: 15000 });

  it("should search movies by query", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.movies.search({ q: "Inception", page: 1 });

    expect(result).toHaveProperty("movies");
    expect(result).toHaveProperty("total");
    expect(result).toHaveProperty("page");
    expect(Array.isArray(result.movies)).toBe(true);
  }, { timeout: 10000 });

  it("should fetch movie by ID", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Test with The Shawshank Redemption
    const result = await caller.movies.byId({ id: "tt0111161" });

    expect(result).toHaveProperty("id");
    expect(result).toHaveProperty("title");
    expect(result.id).toBe("tt0111161");
    expect(result.title).toBe("The Shawshank Redemption");
  }, { timeout: 10000 });
});
