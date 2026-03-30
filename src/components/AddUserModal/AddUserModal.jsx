import { useEffect, useState } from "react";
import s from "./AddUserModal.module.css";

const emptyForm = {
  fullName: "",
  email: "",
  login: "",
  phone: "",
  group: "",
  post: "",
  salary: "",
};

export default function AddUserModal({ isOpen, onClose, onSubmit, groups }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setForm(emptyForm);
      setErrors({});
      setSubmitError("");
      setSaving(false);
    }
  }, [isOpen]);

  function checkForm() {
    const err = {};
    if (!form.fullName.trim()) err.fullName = true;
    if (!form.email.trim()) err.email = true;
    if (!form.login.trim()) err.login = true;
    if (!form.phone.trim()) err.phone = true;
    if (!form.post.trim()) err.post = true;
    if (form.salary === "") err.salary = true;
    return err;
  }

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function inputClass(bad) {
    if (bad) return s.input + " " + s.inputError;
    return s.input;
  }

  async function onFormSubmit(e) {
    e.preventDefault();

    const err = checkForm();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    try {
      setSaving(true);
      setSubmitError("");
      await onSubmit({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        login: form.login.trim(),
        phone: form.phone.trim(),
        group: form.group.trim(),
        post: form.post.trim(),
        salary: Number(form.salary),
      });
    } catch {
      setSubmitError("Не удалось добавить пользователя");
    } finally {
      setSaving(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className={s.overlay} onClick={onClose}>
      <div className={s.card} onClick={(e) => e.stopPropagation()}>
        <div className={s.header}>
          <h2 className={s.title}>Добавить пользователя</h2>
          <button type="button" className={s.closeButton} onClick={onClose}>
            +
          </button>
        </div>

        <form className={s.form} onSubmit={onFormSubmit}>
          <input
            name="fullName"
            placeholder="Имя Фамилия"
            className={inputClass(errors.fullName)}
            value={form.fullName}
            onChange={onChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Электронная почта"
            className={inputClass(errors.email)}
            value={form.email}
            onChange={onChange}
          />

          <input
            name="login"
            placeholder="Логин"
            className={inputClass(errors.login)}
            value={form.login}
            onChange={onChange}
          />

          <input
            name="phone"
            placeholder="Номер телефона"
            className={inputClass(errors.phone)}
            value={form.phone}
            onChange={onChange}
          />

          <select
            name="group"
            className={s.input}
            value={form.group}
            onChange={onChange}
          >
            <option value="">Без отдела</option>
            {groups.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>

          <input
            name="post"
            placeholder="Должность"
            className={inputClass(errors.post)}
            value={form.post}
            onChange={onChange}
          />

          <input
            name="salary"
            type="number"
            placeholder="Зарплата"
            className={inputClass(errors.salary)}
            value={form.salary}
            onChange={onChange}
          />

          {Object.keys(errors).length > 0 && (
            <div className={s.errorText}>Заполните все нужные поля</div>
          )}

          {submitError && <div className={s.errorText}>{submitError}</div>}

          <div className={s.actions}>
            <button
              type="button"
              className={`${s.button} ${s.buttonCancel}`}
              onClick={onClose}
            >
              Отмена
            </button>

            <button type="submit" className={`${s.button} ${s.buttonAdd}`}>
              {saving ? "Добавление..." : "Добавить"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
