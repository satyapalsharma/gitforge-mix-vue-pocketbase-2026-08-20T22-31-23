/**
 * Barrel file that re-exports all shared type definitions.
 *
 * @remarks Import types from this module to avoid deep import paths.
 *
 * @example
 * ```ts
 * import type { User, Transaction, Category, Budget } from "@/types";
 * ```
 */
export * from "./user";
export * from "./transaction";
export * from "./category";
export * from "./budget";
