import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createUser, getUserByEmail, hashPassword, verifyPassword, storeVerificationCode, verifyCode, updateUserLastSignedIn, getDb } from "./db";
import { users } from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";
import { sdk } from "./_core/sdk";

// Popular movies IMDb IDs for Netflix-style content
const POPULAR_MOVIES = [
  "tt0111161", // The Shawshank Redemption
  "tt0068646", // The Godfather
  "tt0071562", // The Godfather Part II
  "tt0468569", // The Dark Knight
  "tt0050083", // 12 Angry Men
  "tt0108052", // Schindler's List
  "tt0110912", // Pulp Fiction
  "tt0137523", // Fight Club
  "tt0109830", // Forrest Gump
  "tt0080684", // The Empire Strikes Back
  "tt0816692", // Interstellar
  "tt1375666", // Inception
  "tt0482571", // The Prestige
  "tt0133093", // The Matrix
  "tt0120737", // The Lord of the Rings: The Fellowship of the Ring
  "tt0167260", // The Lord of the Rings: The Return of the King
  "tt0848228", // The Avengers
  "tt1345836", // The Dark Knight Rises
];

async function fetchMovieFromOMDb(imdbId: string) {
  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) throw new Error("OMDB_API_KEY not configured");

  const url = new URL("https://www.omdbapi.com/");
  url.searchParams.set("i", imdbId);
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error(`OMDb API error: ${response.status}`);

  const data = await response.json() as any;
  if (data.Response === "False") throw new Error(data.Error);

  return {
    id: data.imdbID,
    title: data.Title,
    year: data.Year,
    description: data.Plot,
    thumbnail: data.Poster !== "N/A" ? data.Poster : `https://via.placeholder.com/300x450?text=${encodeURIComponent(data.Title)}`,
    rating: data.imdbRating,
    genre: data.Genre,
    director: data.Director,
    streamUrl: `https://vidsrc.to/embed/movie/${data.imdbID}`,
  };
}

export const appRouter = router({
  system: systemRouter,

  movies: router({
    // Featured movies - popular movies from OMDb
    featured: publicProcedure.query(async () => {
      try {
        const featuredIds = POPULAR_MOVIES.slice(0, 6);
        const movies = [];

        for (const imdbId of featuredIds) {
          try {
            const movie = await fetchMovieFromOMDb(imdbId);
            movies.push(movie);
          } catch (error) {
            console.error(`Failed to fetch movie ${imdbId}:`, error);
          }
        }

        return movies;
      } catch (error) {
        console.error("Failed to fetch featured movies:", error);
        return [];
      }
    }),

    // List movies - paginated popular movies
    list: publicProcedure
      .input(z.object({ page: z.number().default(1) }).optional())
      .query(async ({ input }) => {
        try {
          const page = input?.page || 1;
          const itemsPerPage = 12;
          const startIndex = (page - 1) * itemsPerPage;
          const endIndex = startIndex + itemsPerPage;

          const pageMovieIds = POPULAR_MOVIES.slice(startIndex, endIndex);
          const movies = [];

          for (const imdbId of pageMovieIds) {
            try {
              const movie = await fetchMovieFromOMDb(imdbId);
              movies.push(movie);
            } catch (error) {
              console.error(`Failed to fetch movie ${imdbId}:`, error);
            }
          }

          return movies;
        } catch (error) {
          console.error("Failed to fetch movies:", error);
          return [];
        }
      }),

    // Search movies
    search: publicProcedure
      .input(z.object({ query: z.string() }))
      .query(async ({ input }) => {
        try {
          const apiKey = process.env.OMDB_API_KEY;
          if (!apiKey) throw new Error("OMDB_API_KEY not configured");

          const url = new URL("https://www.omdbapi.com/");
          url.searchParams.set("s", input.query);
          url.searchParams.set("apikey", apiKey);

          const response = await fetch(url.toString());
          if (!response.ok) throw new Error(`OMDb API error: ${response.status}`);

          const data = await response.json() as any;
          if (data.Response === "False") return [];

          return (data.Search || []).map((item: any) => ({
            id: item.imdbID,
            title: item.Title,
            year: item.Year,
            thumbnail: item.Poster !== "N/A" ? item.Poster : `https://via.placeholder.com/300x450?text=${encodeURIComponent(item.Title)}`,
            description: "",
            rating: "N/A",
            genre: "",
            director: "",
            streamUrl: `https://vidsrc.to/embed/movie/${item.imdbID}`,
          }));
        } catch (error) {
          console.error("Search error:", error);
          return [];
        }
      }),

    // Get movie by ID
    byId: publicProcedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        try {
          return await fetchMovieFromOMDb(input.id);
        } catch (error) {
          console.error("Failed to fetch movie:", error);
          throw error;
        }
      }),
  }),

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),

    // Register new user
    register: publicProcedure
      .input(
        z.object({
          email: z.string().email("Email inválido"),
          password: z.string().min(8, "Senha deve ter no mínimo 8 caracteres"),
          confirmPassword: z.string(),
        }).refine((data) => data.password === data.confirmPassword, {
          message: "Senhas não conferem",
          path: ["confirmPassword"],
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Check if user already exists
          const existingUser = await getUserByEmail(input.email);
          if (existingUser) {
            throw new Error("Email já cadastrado");
          }

          // Generate verification code
          const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
          
          // Store verification code in database
          await storeVerificationCode(input.email, verificationCode);
          
          // Store password temporarily (will be hashed after verification)
          if (!(global as any).tempRegistrations) {
            (global as any).tempRegistrations = new Map();
          }
          (global as any).tempRegistrations.set(input.email, {
            password: input.password,
            timestamp: Date.now(),
          });

          // TODO: Send verification code to email
          console.log(`Verification code for ${input.email}: ${verificationCode}`);

          return {
            success: true,
            message: "Código de verificação enviado para seu email",
            email: input.email,
          };
        } catch (error) {
          console.error("Registration error:", error);
          throw error;
        }
      }),

    // Verify registration code
    verifyCode: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          code: z.string().length(6, "Código deve ter 6 dígitos"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Verify code format
          if (!/^\d{6}$/.test(input.code)) {
            throw new Error("Código inválido");
          }

          // Verify code from database
          await verifyCode(input.email, input.code);

          // Get temporary password
          if (!(global as any).tempRegistrations) {
            throw new Error("Registro não encontrado");
          }
          const tempData = (global as any).tempRegistrations.get(input.email);
          if (!tempData) {
            throw new Error("Registro expirado");
          }

          // Hash password and create user
          const passwordHash = await hashPassword(tempData.password);
          await createUser(input.email, passwordHash, input.email.split("@")[0]);

          // Clean up temporary data
          (global as any).tempRegistrations.delete(input.email);

          return {
            success: true,
            message: "Email verificado com sucesso. Conta criada!",
          };
        } catch (error) {
          console.error("Verification error:", error);
          throw error;
        }
      }),

    // Login - Aceita email ou username
    login: publicProcedure
      .input(
        z.object({
          email: z.string(),
          password: z.string(),
          rememberMe: z.boolean().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          // Tenta buscar por email ou por nome de usuário
          let user = await getUserByEmail(input.email);
          
          // Se não encontrou por email, tenta buscar por nome de usuário
          if (!user) {
            const db = await getDb();
            if (db) {
              const result = await db.select().from(users).where(eq(users.name, input.email)).limit(1);
              user = result.length > 0 ? result[0] : null;
            }
          }
          
          if (!user) throw new Error("Email ou senha incorretos");
          if (!user.passwordHash) throw new Error("Usuário não registrado com email/senha");

          const isPasswordValid = await verifyPassword(input.password, user.passwordHash);
          if (!isPasswordValid) throw new Error("Email ou senha incorretos");

          await updateUserLastSignedIn(user.id);

          // Criar sessão real (Session Cookie)
          const sessionToken = await sdk.createSessionToken(user.openId || `local_${user.id}`, {
            name: user.name || user.email,
            expiresInMs: input.rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000
          });

          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, sessionToken, {
            ...cookieOptions,
            maxAge: input.rememberMe ? 30 * 24 * 60 * 60 * 1000 : undefined
          });

          return {
            success: true,
            message: "Login realizado com sucesso",
            user: {
              id: user.id.toString(),
              email: user.email,
              name: user.name,
              role: user.role
            }
          };
        } catch (error) {
          console.error("Login error:", error);
          throw error;
        }
      }),

    // Admin Procedures
    listUsers: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.name !== "snowx") throw new Error("Acesso negado");
      const dbInstance = await getDb();
      if (!dbInstance) throw new Error("DB not available");
      return await dbInstance.select().from(users).orderBy(desc(users.createdAt));
    }),

    registerDirect: protectedProcedure
      .input(z.object({
        email: z.string().email(),
        password: z.string(),
        name: z.string().optional()
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.name !== "snowx") throw new Error("Acesso negado");
        const existing = await getUserByEmail(input.email);
        if (existing) throw new Error("Email já cadastrado");

        const passwordHash = await hashPassword(input.password);
        await createUser(input.email, passwordHash, input.name);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
