import { useMemo } from "react";
import type { Transaction } from "../../models/Transaction";
import "./Dashboard.css";

interface PulseStripProps {
  transactions: Transaction[];
  buckets?: number;
}

/**
 * Renders recent transaction volume as an EKG-style pulse line.
 * Buckets transactions into evenly spaced time slices and maps
 * count -> vertical spike, so bursts of activity read as a heartbeat.
 */
export default function PulseStrip({ transactions, buckets = 24 }: PulseStripProps) {
  const points = useMemo(() => buildPulsePoints(transactions, buckets), [transactions, buckets]);

  return (
    <div className="pulse-strip">
      <div className="pulse-label">Activity</div>
      <svg viewBox="0 0 600 34" preserveAspectRatio="none">
        <polyline className="pulse-line" points={points} />
      </svg>
    </div>
  );
}

function buildPulsePoints(transactions: Transaction[], buckets: number): string {
  const width = 600;
  const baseline = 17;
  const step = width / (buckets - 1);

  if (transactions.length === 0) {
    return Array.from({ length: buckets }, (_, i) => `${i * step},${baseline}`).join(" ");
  }

  const times = transactions.map((t) => new Date(t.timestamp).getTime());
  const min = Math.min(...times);
  const max = Math.max(...times);
  const span = max - min || 1;

  const counts = new Array(buckets).fill(0);
  times.forEach((t) => {
    const idx = Math.min(buckets - 1, Math.floor(((t - min) / span) * (buckets - 1)));
    counts[idx] += 1;
  });

  const maxCount = Math.max(...counts, 1);

  return counts
    .map((count, i) => {
      const spike = (count / maxCount) * 13;
      const y = i % 2 === 0 ? baseline - spike : baseline + spike * 0.6;
      return `${i * step},${count === 0 ? baseline : y.toFixed(1)}`;
    })
    .join(" ");
}
