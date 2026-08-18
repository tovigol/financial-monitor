import React from 'react';
import StatusBadge from './StatusBadge';

// Local Transaction type to avoid missing external module during build
interface Transaction {
  id: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string | number | Date;
}

interface TransactionTableProps {
  transactions: Transaction[];
}

export default function TransactionTable({ transactions }: TransactionTableProps) {
  return (
    <div className="transaction-table-wrapper glass-panel">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>מזהה עסקה</th>
            <th>סכום</th>
            <th>מטבע</th>
            <th>סטטוס</th>
            <th>תאריך</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.id}</td>
              <td style={{ fontWeight: 'bold' }}>{tx.amount.toLocaleString()}</td>
              <td>{tx.currency}</td>
              <td><StatusBadge status={tx.status as any} /></td>
              <td>{new Date(tx.createdAt).toLocaleDateString('he-IL')}</td>
            </tr>
          ))}
          {transactions.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>
                לא נמצאו עסקאות
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}