import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createContext(): TrpcContext {
  return {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("auth procedures - complete flow", () => {
  const testEmail = `test-${Date.now()}@example.com`;
  const testPassword = "SecurePassword123";
  let verificationCode = "";

  it("should register a new user with valid email and password", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.register({
      email: testEmail,
      password: testPassword,
      confirmPassword: testPassword,
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Código de verificação");
    expect(result.email).toBe(testEmail);
  });

  it("should reject registration with invalid email", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.register({
        email: "invalid-email",
        password: "SecurePassword123",
        confirmPassword: "SecurePassword123",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Email inválido");
    }
  });

  it("should reject registration with short password", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.register({
        email: "test@example.com",
        password: "short",
        confirmPassword: "short",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("no mínimo 8 caracteres");
    }
  });

  it("should reject registration when passwords don't match", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.register({
        email: "test@example.com",
        password: "SecurePassword123",
        confirmPassword: "DifferentPassword123",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("não conferem");
    }
  });

  it("should verify a valid 6-digit code", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    // Extract the verification code from temporary storage
    if (!(global as any).tempRegistrations) {
      (global as any).tempRegistrations = new Map();
    }
    
    // For testing, we'll use a known code format
    // In production, this would come from the email
    const testCode = "123456";
    
    // Store a verification code for testing
    const { storeVerificationCode } = await import("./db");
    await storeVerificationCode(testEmail, testCode);

    // Store the password temporarily
    (global as any).tempRegistrations.set(testEmail, {
      password: testPassword,
      timestamp: Date.now(),
    });

    const result = await caller.auth.verifyCode({
      email: testEmail,
      code: testCode,
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("verificado com sucesso");
  });

  it("should reject verification with invalid code format", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.verifyCode({
        email: "test@example.com",
        code: "12345", // Only 5 digits
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("6 dígitos");
    }
  });

  it("should reject verification with non-numeric code", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.auth.verifyCode({
        email: "test@example.com",
        code: "ABCDEF",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("inválido");
    }
  });

  it("should login with valid credentials after registration", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    // First, complete the registration process
    const registerResult = await caller.auth.register({
      email: testEmail,
      password: testPassword,
      confirmPassword: testPassword,
    });

    expect(registerResult.success).toBe(true);

    // Verify the code
    const testCode = "123456";
    const { storeVerificationCode } = await import("./db");
    await storeVerificationCode(testEmail, testCode);

    (global as any).tempRegistrations.set(testEmail, {
      password: testPassword,
      timestamp: Date.now(),
    });

    const verifyResult = await caller.auth.verifyCode({
      email: testEmail,
      code: testCode,
    });

    expect(verifyResult.success).toBe(true);

    // Now try to login
    const loginResult = await caller.auth.login({
      email: testEmail,
      password: testPassword,
      rememberMe: true,
    });

    expect(loginResult.success).toBe(true);
    expect(loginResult.message).toContain("sucesso");
    expect(loginResult.user).toBeDefined();
    expect(loginResult.user?.email).toBe(testEmail);
  });

  it("should include rememberMe flag in login response", async () => {
    const ctx = createContext();
    const caller = appRouter.createCaller(ctx);

    // Complete registration and verification first
    const testEmail2 = `test-${Date.now()}-2@example.com`;
    const testCode = "123456";

    await caller.auth.register({
      email: testEmail2,
      password: testPassword,
      confirmPassword: testPassword,
    });

    const { storeVerificationCode } = await import("./db");
    await storeVerificationCode(testEmail2, testCode);

    (global as any).tempRegistrations.set(testEmail2, {
      password: testPassword,
      timestamp: Date.now(),
    });

    await caller.auth.verifyCode({
      email: testEmail2,
      code: testCode,
    });

    const result = await caller.auth.login({
      email: testEmail2,
      password: testPassword,
      rememberMe: false,
    });

    expect(result.success).toBe(true);
    expect(result.user).toBeDefined();
    expect(result.rememberMe).toBe(false);
  });
});
