import type { Transaction } from "@/types/transaction";

export function exportTransactionsToCSV(transactions: Transaction[]): void {
  const headers = ["Date", "Type", "Category", "Amount", "Note"];

  const escapeCsvField = (field: string): string => {
    if (field.includes(",") || field.includes('"') || field.includes("\n")) {
      return `"${field.replace(/"/g, '""')}"`;
    }
    return field;
  };

  const rows = transactions.map((t) => {
    const date = new Date(t.date).toISOString().split("T")[0];
    const type = t.type;
    const category = t.categoryId;
    const amount = t.amount.toString();
    const note = t.description || "";
    return [date, type, category, amount, note].map(escapeCsvField).join(",");
  });

  const csvContent = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const today = new Date().toISOString().split("T")[0];
  link.setAttribute("href", url);
  link.setAttribute("download", `transactions_${today}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
