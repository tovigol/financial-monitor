import type{ Transaction } from "../../models/Transaction";
import StatusBadge from "./StatusBadge";
import "./Dashboard.css";

interface TransactionTableProps {
  transactions: Transaction[];
  newestId?: string | null;
}

export default function TransactionTable({ transactions, newestId }: TransactionTableProps) {
  return (
    <div className="feed-wrapper">
      <table className="feed-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Status</th>
            <th>Date</th>
            <th>Currency</th>
            <th className="num">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.transactionId} className={tx.transactionId === newestId ? "row-new" : ""}>
              <td className="cell-id">{tx.transactionId}</td>
              <td>
                <StatusBadge status={tx.status} />
              </td>
              <td className="cell-date">
                {new Date(tx.timestamp).toLocaleString("en-US")}
              </td>
              <td>{tx.currency}</td>
              <td className="cell-amount">
                {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {transactions.length === 0 && <div className="feed-empty">No matching transactions found</div>}
    </div>
  );
}
