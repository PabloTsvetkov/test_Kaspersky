import { useCallback, useEffect, useState } from "react";

import { getUsers, createUser, deleteUsers } from "../api/usersApi";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addUser = useCallback(async (data) => {
    try {
      const newUser = await createUser(data);
      setUsers((prev) => [...prev, newUser]);
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }, []);

  const removeUsers = useCallback(async (usersToDelete) => {
    try {
      await deleteUsers(usersToDelete);

      const idsToDelete = new Set(usersToDelete.map((user) => user.id));

      setUsers((prev) => prev.filter((user) => !idsToDelete.has(user.id)));
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return {
    users,
    loading,
    error,
    loadUsers,
    addUser,
    removeUsers,
  };
}
