import { useMemo, useState } from "react";
import { useGroups } from "../../hooks/useGroups";
import { useUsers } from "../../hooks/useUsers";
import s from "./Groups.module.css";

const sortingLabels = {
  nameAsc: "Название: А-Я",
  nameDesc: "Название: Я-А",
  sizeDesc: "Сначала большие",
  sizeAsc: "Сначала маленькие",
};

export default function Groups() {
  const { groups, loading: groupsLoading, error: groupsError } = useGroups();
  const { users, loading: usersLoading, error: usersError } = useUsers();

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("nameAsc");

  const pageData = useMemo(() => {
    const knownGroupNames = new Set(groups.map((group) => group.name));
    const usersByGroup = new Map();
    const withoutGroupUsers = [];
    const externalGroupUsers = [];

    users.forEach((user) => {
      const groupName = String(user.group ?? "").trim();

      if (!groupName) {
        withoutGroupUsers.push(user);
        return;
      }

      const current = usersByGroup.get(groupName) ?? [];
      current.push(user);
      usersByGroup.set(groupName, current);

      if (!knownGroupNames.has(groupName)) {
        externalGroupUsers.push(user);
      }
    });

    const normalizedQuery = searchQuery.trim().toLowerCase();

    let rows = groups.map((group) => {
      const groupUsers = usersByGroup.get(group.name) ?? [];
      const salaries = groupUsers.map((user) => Number(user.salary) || 0);
      const totalSalary = salaries.reduce((acc, salary) => acc + salary, 0);
      const averageSalary = groupUsers.length
        ? Math.round(totalSalary / groupUsers.length)
        : 0;

      return {
        id: group.id,
        name: group.name,
        size: groupUsers.length,
        averageSalary,
        totalSalary,
        samplePosts: [...new Set(groupUsers.map((user) => user.post).filter(Boolean))]
          .slice(0, 3)
          .join(", "),
      };
    });

    if (normalizedQuery) {
      rows = rows.filter((row) => row.name.toLowerCase().includes(normalizedQuery));
    }

    rows.sort((a, b) => {
      if (sortBy === "nameAsc") {
        return a.name.localeCompare(b.name, "ru", { sensitivity: "base" });
      }
      if (sortBy === "nameDesc") {
        return b.name.localeCompare(a.name, "ru", { sensitivity: "base" });
      }
      if (sortBy === "sizeAsc") {
        return a.size - b.size;
      }
      return b.size - a.size;
    });

    const inCatalogUsersCount = rows.reduce((acc, row) => acc + row.size, 0);
    const totalUsersCount = users.length;
    const withoutDepartmentCount = withoutGroupUsers.length;
    const notInCatalogUsersCount = externalGroupUsers.length;

    return {
      rows,
      totalGroupsCount: groups.length,
      totalUsersCount,
      inCatalogUsersCount,
      withoutDepartmentCount,
      notInCatalogUsersCount,
      withoutGroupUsers,
      externalGroupUsers,
    };
  }, [groups, users, searchQuery, sortBy]);

  if (groupsLoading || usersLoading) {
    return <div className={s.message}>Загрузка групп...</div>;
  }

  if (groupsError || usersError) {
    return <div className={s.message}>Ошибка: {groupsError || usersError}</div>;
  }

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div>
          <h1>Группы пользователей</h1>
          <p>
            Справочник отделов и распределение сотрудников по группам в системе.
          </p>
        </div>
      </header>

      <section className={s.stats}>
        <article className={s.statCard}>
          <span>Групп в справочнике</span>
          <strong>{pageData.totalGroupsCount}</strong>
        </article>
        <article className={s.statCard}>
          <span>Пользователей всего</span>
          <strong>{pageData.totalUsersCount}</strong>
        </article>
        <article className={s.statCard}>
          <span>В отделах из справочника</span>
          <strong>{pageData.inCatalogUsersCount}</strong>
        </article>
        <article className={s.statCard}>
          <span>Без отдела</span>
          <span className={s.statHint}>пустое поле «отдел» у пользователя</span>
          <strong>{pageData.withoutDepartmentCount}</strong>
        </article>
        <article className={s.statCard}>
          <span>Отдел не из справочника</span>
          <span className={s.statHint}>
            отдел указан, но его нет в списке групп
          </span>
          <strong>{pageData.notInCatalogUsersCount}</strong>
        </article>
      </section>

      <section className={s.controls}>
        <input
          className={s.search}
          type="text"
          placeholder="Поиск по названию группы"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />

        <select
          className={s.select}
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          {Object.entries(sortingLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </section>

      <section className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Группа</th>
              <th>Сотрудников</th>
              <th>Средняя зарплата</th>
              <th>Фонд оплаты</th>
              <th>Примеры должностей</th>
            </tr>
          </thead>
          <tbody>
            {pageData.rows.length === 0 ? (
              <tr>
                <td colSpan="5" className={s.empty}>
                  Группы по запросу не найдены
                </td>
              </tr>
            ) : (
              pageData.rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.size}</td>
                  <td>{row.averageSalary.toLocaleString("ru-RU")} ₽</td>
                  <td>{row.totalSalary.toLocaleString("ru-RU")} ₽</td>
                  <td className={s.posts}>
                    {row.samplePosts || "Нет данных по должностям"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      {(pageData.withoutGroupUsers.length > 0 ||
        pageData.externalGroupUsers.length > 0) && (
        <section className={s.alertBlock}>
          <h2>Требует внимания</h2>

          {pageData.withoutGroupUsers.length > 0 && (
            <p>
              Пользователи без отдела (поле не заполнено):{" "}
              <strong>{pageData.withoutGroupUsers.length}</strong>
            </p>
          )}

          {pageData.externalGroupUsers.length > 0 && (
            <p>
              Пользователи с отделом, которого нет в справочнике групп:{" "}
              <strong>{pageData.externalGroupUsers.length}</strong>
            </p>
          )}
        </section>
      )}
    </div>
  );
}