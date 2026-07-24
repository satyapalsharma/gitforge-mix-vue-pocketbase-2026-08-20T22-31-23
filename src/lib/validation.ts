import { z } from "zod";
import type { TransactionCreate, CategoryCreate, BudgetCreate, RegisterCredentials, LoginCredentials } from "@/types";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
}) as z.ZodType<LoginCredentials>;

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().optional(),
}) as z.ZodType<RegisterCredentials>;

export const transactionCreateSchema = z.object({
  type: z.enum(["income", "expense"], {
    required_error: "Type is required",
    invalid_type_error: "Type must be income or expense",
  }),
  amount: z.number().positive("Amount must be positive"),
  categoryId: z.string().min(1, "Category is required"),
  description: z.string().optional(),
  date: z.string().datetime("Invalid date format"),
}) as z.ZodType<TransactionCreate>;

export const categoryCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name too long"),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex color"),
  icon: z.string().optional(),
}) as z.ZodType<CategoryCreate>;

export const budgetCreateSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  amount: z.number().positive("Amount must be positive"),
  period: z.enum(["weekly", "monthly", "yearly"], {
    required_error: "Period is required",
    invalid_type_error: "Period must be weekly, monthly, or yearly",
  }),
  startDate: z.string().datetime("Invalid start date"),
  endDate: z.string().datetime("Invalid end date"),
}) as z.ZodType<BudgetCreate>;
