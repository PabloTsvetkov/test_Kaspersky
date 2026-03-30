import { useState } from "react";
import s from "./DeleteUsersModal.module.css";

export default function DeleteUsersModal({
  isOpen,
  count = 0,
  onClose,
  onConfirm,
}) {
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function close() {
    setSaving(false);
    setSubmitError("");
    onClose();
  }

  async function confirm() {
    try {
      setSaving(true);
      setSubmitError("");
      await onConfirm();
    } catch {
      setSubmitError("Не удалось удалить");
      setSaving(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className={s.overlay} onClick={close}>
      <div className={s.card} onClick={(e) => e.stopPropagation()}>
        <div className={s.header}>
          <h2 className={s.title}>Удаление</h2>
          <button type="button" className={s.closeButton} onClick={close}>
            +
          </button>
        </div>

        <div className={s.text}>
          Удалить выбранных пользователей? Штук: {count}
        </div>

        {submitError && <div className={s.errorText}>{submitError}</div>}

        <div className={s.actions}>
          <button
            type="button"
            className={`${s.button} ${s.buttonCancel}`}
            onClick={close}
          >
            Отмена
          </button>

          <button
            type="button"
            className={`${s.button} ${s.buttonDanger}`}
            onClick={confirm}
          >
            {saving ? "Удаление..." : "Удалить"}
          </button>
        </div>
      </div>
    </div>
  );
}
