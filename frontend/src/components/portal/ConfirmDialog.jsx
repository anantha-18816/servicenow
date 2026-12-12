import Modal from './Modal';

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Confirm action',
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'primary',
  loading = false,
  children,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      size="sm"
      footer={(
        <>
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>{cancelLabel}</button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={tone === 'danger'
              ? 'inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-rose-700 disabled:opacity-60'
              : 'btn-primary'}
          >
            {loading ? 'Working...' : confirmLabel}
          </button>
        </>
      )}
    >
      {children}
    </Modal>
  );
}
