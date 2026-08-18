import type { CreateTransactionPayload, Transaction } from "../models/Transaction";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Request failed (${res.status}): ${body || res.statusText}`);
  }
  
  // השורות החדשות שימנעו את הקריסה
  if (res.status === 202 || res.status === 204) {
    return {} as T; 
  }

  return res.json() as Promise<T>;
}

export async function getTransactions(): Promise<Transaction[]> {
  const res = await fetch(`${API_BASE_URL}/transactions`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  return parseResponse<Transaction[]>(res);
}

export async function createTransaction(
  payload: CreateTransactionPayload
): Promise<Transaction> {
  const res = await fetch(`${API_BASE_URL}/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse<Transaction>(res);
}
