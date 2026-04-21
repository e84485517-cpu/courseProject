type User = {
  email: string;
  password: string;
};

const KEY = "cinema_users";

export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export function saveUsers(users: User[]) {
  localStorage.setItem(KEY, JSON.stringify(users));
}

export function registerUser(email: string, password: string) {
  const users = getUsers();

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return { ok: false, message: "Пользователь уже существует" };
  }

  users.push({ email, password });
  saveUsers(users);

  return { ok: true };
}

export function loginUser(email: string, password: string) {
  const users = getUsers();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return { ok: false, message: "Неверный email или пароль" };
  }

  localStorage.setItem("cinema_auth", email);

  return { ok: true };
}