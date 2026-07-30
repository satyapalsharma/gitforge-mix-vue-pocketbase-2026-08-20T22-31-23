import { describe, it, expect, vi } from "vitest";
import { logger } from "@/lib/logger";

describe("Logger", () => {
  it("should log info messages", () => {
    const spy = vi.spyOn(console, "info").mockImplementation(() => {});
    logger.info("test info");
    expect(spy).toHaveBeenCalledWith("[INFO]", "test info");
    spy.mockRestore();
  });

  it("should log error messages", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    logger.error("test error");
    expect(spy).toHaveBeenCalledWith("[ERROR]", "test error");
    spy.mockRestore();
  });

  it("should log warn messages", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    logger.warn("test warn");
    expect(spy).toHaveBeenCalledWith("[WARN]", "test warn");
    spy.mockRestore();
  });

  it("should log debug messages when level is debug", () => {
    logger.setLevel("debug");
    const spy = vi.spyOn(console, "debug").mockImplementation(() => {});
    logger.debug("test debug");
    expect(spy).toHaveBeenCalledWith("[DEBUG]", "test debug");
    spy.mockRestore();
    logger.setLevel("info");
  });

  it("should not log debug messages when level is info", () => {
    const spy = vi.spyOn(console, "debug").mockImplementation(() => {});
    logger.debug("test debug");
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
