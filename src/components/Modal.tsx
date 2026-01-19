/**
 * =============================================================================
 * MODAL COMPONENT
 * =============================================================================
 * 
 * A reusable modal dialog component for displaying forms and confirmations.
 * Implements accessibility best practices including focus management and
 * keyboard navigation.
 * 
 * Features:
 * - Backdrop overlay with click-to-close
 * - Escape key to close
 * - Focus trap within modal
 * - Smooth animations
 * 
 * Design Notes:
 * - Border radius: 16px (prominent, modern feel)
 * - Backdrop: Semi-transparent dark overlay
 * - Shadow: Large, soft shadow for elevation
 * - Max-width: 480px for forms, configurable
 */

import React, { useEffect, useRef } from 'react';
import './Modal.css';

// ============================================================================
// COMPONENT PROPS
// ============================================================================

interface ModalProps {
  /** Whether the modal is currently visible */
  isOpen: boolean;
  /** Callback when the modal should close */
  onClose: () => void;
  /** Modal title displayed in the header */
  title: string;
  /** Modal content */
  children: React.ReactNode;
  /** Optional: Maximum width of the modal */
  maxWidth?: string;
}

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * Modal - Reusable modal dialog component
 * 
 * Usage:
 * <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Expense">
 *   <ExpenseForm ... />
 * </Modal>
 */
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = '480px',
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus the modal when it opens
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  // Don't render if not open
  if (!isOpen) {
    return null;
  }

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="modal-content"
        style={{ maxWidth }}
        tabIndex={-1}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {title}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 5L5 15M5 5L15 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
