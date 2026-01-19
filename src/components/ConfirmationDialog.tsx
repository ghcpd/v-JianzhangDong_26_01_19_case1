type Props = {
  open: boolean;
  title: string;
  description?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

function ConfirmationDialog({ open, title, description, onConfirm, onCancel }: Props) {
  if (!open) return null;

  return (
    <div className="dialog-backdrop" role="dialog" aria-modal="true">
      <div className="dialog">
        <h3 style={{ marginTop: 0 }}>{title}</h3>
        {description && <p style={{ color: 'var(--muted)' }}>{description}</p>}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
          <button className="button ghost" onClick={onCancel}>
            Cancel
          </button>
          <button className="button" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationDialog;
