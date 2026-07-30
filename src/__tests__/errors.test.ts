import { describe, it, expect } from "vitest";
import { AppError, UnauthorizedError, ConflictError, BadRequestError, NotFoundError } from "@/lib/errors";

describe("AppError", () => {
  it("should create an AppError with default status code", () => {
    const error = new AppError("test error");
    expect(error.message).toBe("test error");
    expect(error.statusCode).toBe(500);
    expect(error.name).toBe("AppError");
  });

  it("should create an AppError with custom status code", () => {
    const error = new AppError("test", 418);
    expect(error.statusCode).toBe(418);
  });
});

describe("UnauthorizedError", () => {
  it("should create with default message and 401 status", () => {
    const error = new UnauthorizedError();
    expect(error.message).toBe("Unauthorized");
    expect(error.statusCode).toBe(401);
    expect(error.name).toBe("UnauthorizedError");
  });
});

describe("ConflictError", () => {
  it("should create with default message and 409 status", () => {
    const error = new ConflictError();
    expect(error.message).toBe("Conflict");
    expect(error.statusCode).toBe(409);
    expect(error.name).toBe("ConflictError");
  });
});

describe("BadRequestError", () => {
  it("should create with default message and 400 status", () => {
    const error = new BadRequestError();
    expect(error.message).toBe("Bad request");
    expect(error.statusCode).toBe(400);
    expect(error.name).toBe("BadRequestError");
  });
});

describe("NotFoundError", () => {
  it("should create with default message and 404 status", () => {
    const error = new NotFoundError();
    expect(error.message).toBe("Not found");
    expect(error.statusCode).toBe(404);
    expect(error.name).toBe("NotFoundError");
  });
});
