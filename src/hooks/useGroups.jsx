import { useEffect, useState } from "react";
import { getGroups } from "../api/groupsApi";

export function useGroups() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadGroups() {
      try {
        setLoading(true);
        setError(null);
        const data = await getGroups();
        setGroups(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadGroups();
  }, []);

  return {
    groups,
    loading,
    error,
  };
}
