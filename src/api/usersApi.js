import { request } from "./mainApi";

export function getUsers() {
  return request("/users");
}

export function createUser(data) {
  return request("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteUsers(users) {
  const usersToDelete = users.filter((user) => user?.id != null);

  if (usersToDelete.length === 0) {
    return [];
  }

  try {
    const deletePromises = usersToDelete.map((user) =>
      request(`/users/${user.id}`, {
        method: "DELETE",
      })
    );

    return await Promise.all(deletePromises);
    
  } catch (error) {
    console.error("Ошибка при удалении пользователей:", error);
    throw error;
  }
}