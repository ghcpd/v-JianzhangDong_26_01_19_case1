/**
 * =============================================================================
 * CONFIRM DIALOG COMPONENT
 * =============================================================================
 * 
 * A reusable confirmation dialog for destructive actions like deleting expenses.
 * Provides clear messaging and prominent action buttons.
 * 
 * Features:
 * - Clear warning message
 * - Cancel and Confirm buttons
 * - Configurable button labels and colors
 * 
 * Design Notes:
 * - Uses Modal component as base
 * - Delete button: Red color (#EF4444) for destructive actions
 * - Clear visual hierarchy with icon and message
 */

import React from 'react';
import Modal from './Modal';
import './ConfirmDialog.css';

// ============================================================================
// COMPONENT PROPS
// ============================================================================

interface ConfirmDialogProps {
  /** Whether the dialog is currently visible */
  isOpen: boolean;
  /** Callback when the dialog should close */
  onClose: () => void;
  /** Callback when user confirms the action */
  onConfirm: () => void;
  /** Dialog title */
  title: string;
  /** Dialog message/description */
  message: string;
  /** Label for confirm button (default: "Confirm") */
  confirmLabel?: string;
  /** Label for cancel button (default: "Cancel") */
  cancelLabel?: string;
  /** Whether this is a destructive action (shows red button) */
  isDestructive?: boolean;
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * ConfirmDialog - Confirmation dialog for important actions
 * 
 * Usage:
 * <ConfirmDialog
 *   isOpen={showConfirm}
 *   onClose={() => setShowConfirm(false)}
 *   onConfirm={handleDelete}
 *   title="Delete Expense"
 *   message="Are you sure you want to delete this expense? This action cannot be undone."
 *   confirmLabel="Delete"
 *   isDestructive
 * />
 */
const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isDestructive = false,
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="400px">
      <div className="confirm-dialog">
        {/* Warning Icon */}
        <div className={`confirm-icon ${isDestructive ? 'destructive' : 'info'}`}>
          {isDestructive ? (
            // Trash/Warning Icon for destructive actions
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 7L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 7M10 11V17M14 11V17M15 7V4C15 3.44772 14.5523 3 14 3H10C9.44772 3 9 3.44772 9 4V7M4 7H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            // Info Icon for non-destructive confirmations
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>

        {/* Message */}
        <p className="confirm-message">{message}</p>

        {/* Action Buttons */}
        <div className="confirm-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`btn ${isDestructive ? 'btn-danger' : 'btn-primary'}`}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
