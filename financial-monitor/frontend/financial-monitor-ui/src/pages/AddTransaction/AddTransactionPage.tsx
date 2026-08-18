import { useState } from "react";
import { createTransaction } from "../../services/transactionApi";
import "./AddTransactionPage.css";

type TransactionStatus = "Completed" | "Pending" | "Failed";

export default function AddTransactionPage() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<TransactionStatus>("Pending");
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setIsLoading(true);
      await createTransaction({
        transactionId: crypto.randomUUID(),
        amount: Number(amount),
        currency,
        status,
        timestamp: new Date().toISOString(),
      });
      setMessage("Transaction created successfully");
      setAmount("");
    } catch {
      setMessage("Failed creating transaction");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="add-page">
      <div className="add-card">
        <div className="card-header">
          <h1>Create Transaction</h1>
          <p>Simulate an external system sending transactions</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1500.50"
              required
            />
          </div>
          <div className="form-group">
            <label>Currency</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              <option>USD</option>
              <option>EUR</option>
              <option>ILS</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as TransactionStatus)}>
              <option>Completed</option>
              <option>Pending</option>
              <option>Failed</option>
            </select>
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send Transaction"}
          </button>
          {message && (
            <div className={`message${message.startsWith("Failed") ? " error" : ""}`}>
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
