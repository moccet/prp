'use client';

import { ChatAction } from '../../src/lib/chatbot/types';
import styles from './QuickActions.module.css';

interface QuickActionsProps {
  actions: ChatAction[];
  onActionClick: (action: ChatAction) => void;
}

export default function QuickActions({ actions, onActionClick }: QuickActionsProps) {
  return (
    <div className={styles.scrollContainer}>
      <div className={styles.container}>
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={() => onActionClick(action)}
            className={styles.actionButton}
            type="button"
          >
            {action.icon && <span style={{ marginRight: '6px' }}>{action.icon}</span>}
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}