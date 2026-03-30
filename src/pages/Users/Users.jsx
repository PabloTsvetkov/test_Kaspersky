import { useEffect, useMemo, useRef, useState } from "react";
import { useUsers } from "../../hooks/useUsers";
import { useGroups } from "../../hooks/useGroups";
import AddUserModal from "../../components/AddUserModal/AddUserModal";
import DeleteUsersModal from "../../components/DeleteUsersModal/DeleteUsersModal";
import s from "./Users.module.css";

const FILTER_NO_GROUP = "__none__";

function groupText(value) {
  const g = (value || "").trim();
  if (g === "") return "Без отдела";
  return g;
}

const columns = [
  { key: "fullName", label: "Имя Фамилия" },
  { key: "email", label: "Электронная почта" },
  { key: "login", label: "Логин" },
  { key: "phone", label: "Номер телефона" },
  { key: "group", label: "Отдел" },
  { key: "post", label: "Должность" },
  { key: "salary", label: "Зарплата", className: s.salary },
];

export default function Users() {
  const { users, loading, error, addUser, removeUsers } = useUsers();
  const { groups, loading: groupsLoading, error: groupsError } = useGroups();

  const [searchQuery, setSearchQuery] = useState("");
  const [deptOpen, setDeptOpen] = useState(false);
  const [salaryOpen, setSalaryOpen] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [salaryFilter, setSalaryFilter] = useState({ min: "", max: "" });
  const [sort, setSort] = useState({ key: null, direction: "none" });
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const deptRef = useRef(null);
  const salaryRef = useRef(null);
  const selectAllRef = useRef(null);

  const filterGroups = useMemo(() => {
    let list = [];

    if (groups.length > 0) {
      list = groups.map((g) => g.name);
    } else {
      for (const u of users) {
        const g = (u.group || "").trim();
        if (g !== "" && !list.includes(g)) {
          list.push(g);
        }
      }
    }

    let hasEmpty = false;
    for (const u of users) {
      if ((u.group || "").trim() === "") {
        hasEmpty = true;
        break;
      }
    }
    if (hasEmpty) {
      list.push(FILTER_NO_GROUP);
    }

    return list;
  }, [groups, users]);

  const visibleUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = users.slice();

    if (q !== "") {
      list = list.filter((u) => {
        const line =
          (u.fullName || "") +
          " " +
          (u.email || "") +
          " " +
          (u.login || "") +
          " " +
          (u.phone || "") +
          " " +
          groupText(u.group) +
          " " +
          (u.post || "");
        return line.toLowerCase().includes(q);
      });
    }

    if (selectedGroups.length > 0) {
      list = list.filter((u) => {
        const g = (u.group || "").trim();
        const empty = g === "";

        for (const item of selectedGroups) {
          if (item === FILTER_NO_GROUP && empty) return true;
          if (item !== FILTER_NO_GROUP && item === g) return true;
        }
        return false;
      });
    }

    const min = salaryFilter.min === "" ? NaN : Number(salaryFilter.min);
    const max = salaryFilter.max === "" ? NaN : Number(salaryFilter.max);
    if (!Number.isNaN(min)) {
      list = list.filter((u) => Number(u.salary) >= min);
    }
    if (!Number.isNaN(max)) {
      list = list.filter((u) => Number(u.salary) <= max);
    }

    if (sort.key && sort.direction !== "none") {
      list.sort((a, b) => {
        let cmp = 0;

        if (sort.key === "salary") {
          cmp = Number(a.salary) - Number(b.salary);
        } else if (sort.key === "group") {
          const ga = (a.group || "").trim();
          const gb = (b.group || "").trim();
          cmp = ga.localeCompare(gb, "ru");
        } else {
          const va = String(a[sort.key] ?? "");
          const vb = String(b[sort.key] ?? "");
          cmp = va.localeCompare(vb, "ru");
        }

        if (sort.direction === "desc") {
          cmp = -cmp;
        }
        return cmp;
      });
    }

    return list;
  }, [users, searchQuery, selectedGroups, salaryFilter, sort]);

  const allVisibleSelected =
    visibleUsers.length > 0 &&
    visibleUsers.every((u) => selectedUserIds.includes(u.id));

  let selectedUsers = [];
  for (const u of users) {
    if (selectedUserIds.includes(u.id)) {
      selectedUsers.push(u);
    }
  }

  useEffect(() => {
    function onDocMouseDown(e) {
      if (deptRef.current && !deptRef.current.contains(e.target)) {
        setDeptOpen(false);
      }
      if (salaryRef.current && !salaryRef.current.contains(e.target)) {
        setSalaryOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  useEffect(() => {
    if (!selectAllRef.current) return;
    const some =
      visibleUsers.some((u) => selectedUserIds.includes(u.id)) &&
      !allVisibleSelected;
    selectAllRef.current.indeterminate = some;
  }, [visibleUsers, selectedUserIds, allVisibleSelected]);

  function onSortClick(key) {
    setSort((prev) => {
      if (prev.key !== key) {
        return { key, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      if (prev.direction === "desc") {
        return { key: null, direction: "none" };
      }
      return { key, direction: "asc" };
    });
  }

  function sortArrow(key) {
    if (sort.key !== key) return "";
    if (sort.direction === "asc") return " ↑";
    if (sort.direction === "desc") return " ↓";
    return "";
  }

  function toggleGroup(name) {
    setSelectedGroups((prev) => {
      if (prev.includes(name)) {
        return prev.filter((x) => x !== name);
      }
      return [...prev, name];
    });
  }

  function toggleUser(id) {
    setSelectedUserIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
  }

  function selectAllVisible() {
    const ids = visibleUsers.map((u) => u.id);
    if (allVisibleSelected) {
      setSelectedUserIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      const next = [...selectedUserIds];
      for (const id of ids) {
        if (!next.includes(id)) next.push(id);
      }
      setSelectedUserIds(next);
    }
  }

  async function onAdd(userData) {
    await addUser(userData);
    setAddOpen(false);
  }

  async function onDelete() {
    await removeUsers(selectedUsers);
    setSelectedUserIds([]);
    setDeleteOpen(false);
  }

  if (loading || groupsLoading) {
    return <div className={s.message}>Загрузка пользователей...</div>;
  }

  if (error || groupsError) {
    return <div className={s.message}>Ошибка: {error || groupsError}</div>;
  }

  const groupsForModal = filterGroups.filter((x) => x !== FILTER_NO_GROUP);

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div>
          <h1>Пользователи</h1>
          <p>
            Найдено: {visibleUsers.length} · Выбрано: {selectedUsers.length}
          </p>
        </div>

        <div className={s.controls}>
          <div className={s.group}>
            <div className={s.filter} ref={deptRef}>
              <button
                type="button"
                className={s.button}
                onClick={() => {
                  setDeptOpen(!deptOpen);
                  setSalaryOpen(false);
                }}
              >
                Отдел
                {selectedGroups.length > 0
                  ? ` (${selectedGroups.length})`
                  : ""}
              </button>

              {deptOpen && (
                <div className={s.popover}>
                  <div className={s.popoverTitle}>Выберите отделы</div>

                  {filterGroups.length === 0 ? (
                    <div className={s.muted}>Нет доступных отделов</div>
                  ) : (
                    filterGroups.map((name) => (
                      <label key={name} className={s.option}>
                        <input
                          type="checkbox"
                          checked={selectedGroups.includes(name)}
                          onChange={() => toggleGroup(name)}
                        />
                        <span>
                          {name === FILTER_NO_GROUP ? "Без отдела" : name}
                        </span>
                      </label>
                    ))
                  )}

                  <button
                    type="button"
                    className={s.link}
                    onClick={() => setSelectedGroups([])}
                  >
                    Сбросить
                  </button>
                </div>
              )}
            </div>

            <div className={s.filter} ref={salaryRef}>
              <button
                type="button"
                className={s.button}
                onClick={() => {
                  setSalaryOpen(!salaryOpen);
                  setDeptOpen(false);
                }}
              >
                Зарплата
                {(salaryFilter.min || salaryFilter.max) && " •"}
              </button>

              {salaryOpen && (
                <div className={s.popover}>
                  <div className={s.popoverTitle}>Фильтр по зарплате</div>

                  <input
                    type="number"
                    placeholder="От"
                    className={s.input}
                    value={salaryFilter.min}
                    onChange={(e) =>
                      setSalaryFilter({ ...salaryFilter, min: e.target.value })
                    }
                  />

                  <input
                    type="number"
                    placeholder="До"
                    className={s.input}
                    value={salaryFilter.max}
                    onChange={(e) =>
                      setSalaryFilter({ ...salaryFilter, max: e.target.value })
                    }
                  />

                  <button
                    type="button"
                    className={s.link}
                    onClick={() => setSalaryFilter({ min: "", max: "" })}
                  >
                    Сбросить
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              className={`${s.button} ${s.danger}`}
              disabled={selectedUsers.length === 0}
              onClick={() => setDeleteOpen(true)}
            >
              Удалить
            </button>
          </div>

          <div className={s.group}>
            <input
              type="text"
              className={s.search}
              placeholder="Поиск"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button
              type="button"
              className={`${s.button} ${s.primary}`}
              onClick={() => setAddOpen(true)}
            >
              Добавить
            </button>
          </div>
        </div>
      </header>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th className={s.checkbox}>
                <input
                  ref={selectAllRef}
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={selectAllVisible}
                />
              </th>

              {columns.map((col) => (
                <th key={col.key} className={col.className}>
                  <button
                    type="button"
                    className={s.sort}
                    onClick={() => onSortClick(col.key)}
                  >
                    {col.label}
                    {sortArrow(col.key)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {visibleUsers.length === 0 ? (
              <tr>
                <td className={s.empty} colSpan="8">
                  Ничего не найдено
                </td>
              </tr>
            ) : (
              visibleUsers.map((user) => {
                const sel = selectedUserIds.includes(user.id);
                const g = (user.group || "").trim();

                return (
                  <tr
                    key={user.id}
                    className={sel ? s.rowSelected : undefined}
                  >
                    <td className={s.checkbox}>
                      <input
                        type="checkbox"
                        checked={sel}
                        onChange={() => toggleUser(user.id)}
                      />
                    </td>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>{user.login}</td>
                    <td>{user.phone}</td>
                    <td className={g === "" ? s.muted : undefined}>
                      {groupText(user.group)}
                    </td>
                    <td>{user.post}</td>
                    <td className={s.salary}>
                      {Number(user.salary).toLocaleString("ru-RU")} ₽
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <AddUserModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={onAdd}
        groups={groupsForModal}
      />

      <DeleteUsersModal
        isOpen={deleteOpen}
        count={selectedUsers.length}
        onClose={() => setDeleteOpen(false)}
        onConfirm={onDelete}
      />
    </div>
  );
}
