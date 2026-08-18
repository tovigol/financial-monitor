import "./Dashboard.css";

export type ConnectionState = "online" | "offline" | "connecting";

interface LiveStatusProps {
  state: ConnectionState;
}

const LABEL: Record<ConnectionState, string> = {
  online: "LIVE MONITORING",
  connecting: "CONNECTING",
  offline: "DISCONNECTED",
};

export default function LiveStatus({ state }: LiveStatusProps) {
  return (
    <div className={`live-status ${state}`}>
      <span className="live-dot" />
      {LABEL[state]}
    </div>
  );
}
