import { useEffect, useMemo, useRef, useState } from "react";
import KpiCard from "../../components/Dashboard/KpiCard";
import LiveStatus, { type ConnectionState } from "../../components/Dashboard/LiveStatus";
import PulseStrip from "../../components/Dashboard/PulseStrip";
import Filters,  { type FilterState } from "../../components/Dashboard/Filters";
import TransactionTable from "../../components/Dashboard/TransactionTable";
import type { Transaction } from "../../models/Transaction";
import { getTransactions } from "../../services/transactionApi";
import "./MonitorPage.css";

const POLL_INTERVAL_MS = 8000;

export default function MonitorPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [connection, setConnection] = useState<ConnectionState>("connecting");
  const [newestId, setNewestId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    query: "",
    status: "All",
    currency: "All",
  });
  const knownIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const data = await getTransactions();
        if (cancelled) return;

        const incoming = data.find((tx) => !knownIds.current.has(tx.transactionId));
        data.forEach((tx) => knownIds.current.add(tx.transactionId));

        setTransactions(data);
        setConnection("online");
        if (incoming) {
          setNewestId(incoming.transactionId);
          setTimeout(() => setNewestId(null), 900);
        }
      } catch {
        if (!cancelled) setConnection("offline");
      }
    }

    poll();
    const id = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const currencies = useMemo(
    () => Array.from(new Set(transactions.map((t) => t.currency))).sort(),
    [transactions]
  );

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesQuery = tx.transactionId
        .toLowerCase()
        .includes(filters.query.trim().toLowerCase());
      const matchesStatus = filters.status === "All" || tx.status === filters.status;
      const matchesCurrency = filters.currency === "All" || tx.currency === filters.currency;
      return matchesQuery && matchesStatus && matchesCurrency;
    });
  }, [transactions, filters]);

  const stats = useMemo(() => {
    const total = transactions.length;
    const completed = transactions.filter((t) => t.status === "Completed").length;
    const failed = transactions.filter((t) => t.status === "Failed").length;
    const pending = transactions.filter((t) => t.status === "Pending").length;
    const successRate = total ? ((completed / total) * 100).toFixed(1) : "0.0";
    const volume = transactions
      .filter((t) => t.status === "Completed")
      .reduce((sum, t) => sum + t.amount, 0);

    return { total, completed, failed, pending, successRate, volume };
  }, [transactions]);

  return (
    <div className="monitor-page">
      <header className="monitor-header">
        <div>
          <h1>Transaction Ledger</h1>
          <p className="monitor-sub">Real-time payment monitoring system</p>
        </div>
        <LiveStatus state={connection} />
      </header>

      <div className="kpi-row">
        <KpiCard title="Total Transactions" value={stats.total} accent="var(--accent-color)" />
        <KpiCard
          title="Completed"
          value={stats.completed}
          delta={`${stats.pending} pending · ${stats.failed} failed`}
          accent="var(--mint)"
        />
        <KpiCard
          title="Success Rate"
          value={`${stats.successRate}%`}
          deltaPositive={Number(stats.successRate) >= 80}
          accent="var(--amber)"
        />
        <KpiCard
          title="Completed Volume"
          value={stats.volume.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          accent="var(--accent-color)"
        />
      </div>

      <PulseStrip transactions={transactions} />

      <section className="feed-section">
        <div className="feed-section-header">
          <h2>Transaction Journal</h2>
          <Filters filters={filters} currencies={currencies} onChange={setFilters} />
        </div>
        <TransactionTable transactions={filtered} newestId={newestId} />
      </section>
    </div>
  );
}
