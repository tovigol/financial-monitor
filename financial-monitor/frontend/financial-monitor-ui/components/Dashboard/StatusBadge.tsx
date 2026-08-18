import React from 'react';

import type { TransactionStatus } from '../../src/models/Transaction';

import './Dashboard.css';


interface StatusBadgeProps {
  status: TransactionStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusClass = () => {
    switch (status) {
      case 'Completed': return 'status-completed';
      case 'Failed': return 'status-failed';
      case 'Pending': return 'status-pending';
      default: return '';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'Completed': return 'הושלם';
      case 'Failed': return 'נכשל';
      case 'Pending': return 'ממתין';
      default: return status;
    }
  };

  return (
    <span className={`status-badge ${getStatusClass()}`}>
      {getStatusText()}
    </span>
  );
}