import { describe, it, expect } from "vitest";
import { loginSchema, registerSchema, transactionCreateSchema, categoryCreateSchema, budgetCreateSchema } from "@/lib/validation";

describe("loginSchema", () => {
  it("should validate correct credentials", () => {
    const result = loginSchema.parse({ email: "test@example.com", password: "password123" });
    expect(result.email).toBe("test@example.com");
    expect(result.password).toBe("password123");
  });

  it("should reject invalid email", () => {
    expect(() => loginSchema.parse({ email: "invalid", password: "password123" })).toThrow();
  });

  it("should reject short password", () => {
    expect(() => loginSchema.parse({ email: "test@example.com", password: "123" })).toThrow();
  });
});

describe("registerSchema", () => {
  it("should validate correct registration data", () => {
    const result = registerSchema.parse({ email: "test@example.com", password: "password123", name: "Test" });
    expect(result.name).toBe("Test");
  });

  it("should allow optional name", () => {
    const result = registerSchema.parse({ email: "test@example.com", password: "password123" });
    expect(result.name).toBeUndefined();
  });
});

describe("transactionCreateSchema", () => {
  it("should validate correct transaction", () => {
    const result = transactionCreateSchema.parse({
      type: "expense",
      amount: 50,
      categoryId: "cat123",
      description: "Groceries",
      date: new Date().toISOString(),
    });
    expect(result.type).toBe("expense");
    expect(result.amount).toBe(50);
  });

  it("should reject invalid type", () => {
    expect(() => transactionCreateSchema.parse({ type: "invalid", amount: 50, categoryId: "cat123", date: new Date().toISOString() })).toThrow();
  });

  it("should reject negative amount", () => {
    expect(() => transactionCreateSchema.parse({ type: "expense", amount: -10, categoryId: "cat123", date: new Date().toISOString() })).toThrow();
  });
});

describe("categoryCreateSchema", () => {
  it("should validate correct category", () => {
    const result = categoryCreateSchema.parse({ name: "Food", color: "#FF5733" });
    expect(result.name).toBe("Food");
    expect(result.color).toBe("#FF5733");
  });

  it("should reject invalid hex color", () => {
    expect(() => categoryCreateSchema.parse({ name: "Food", color: "red" })).toThrow();
  });
});

describe("budgetCreateSchema", () => {
  it("should validate correct budget", () => {
    const result = budgetCreateSchema.parse({
      categoryId: "cat123",
      amount: 500,
      period: "monthly",
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
    });
    expect(result.period).toBe("monthly");
  });

  it("should reject invalid period", () => {
    expect(() => budgetCreateSchema.parse({ categoryId: "cat123", amount: 500, period: "invalid", startDate: new Date().toISOString(), endDate: new Date().toISOString() })).toThrow();
  });
});
