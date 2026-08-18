import type{ TransactionStatus } from "../../models/Transaction";
import "./Dashboard.css";

interface StatusBadgeProps {
  status: TransactionStatus;
}

const STATUS_CLASS: Record<TransactionStatus, string> = {
  Completed: "status-completed",
  Failed: "status-failed",
  Pending: "status-pending",
};

const STATUS_LABEL: Record<TransactionStatus, string> = {
  Completed: "Completed",
  Failed: "Failed",
  Pending: "Pending",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-tag ${STATUS_CLASS[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}
