import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Pre-seeded Indian demo accounts so you can test Login right away
const DEFAULT_USERS = [
  { id: 'u-1', name: 'Kavya Ramanathan', email: 'kavya.r@queueless.in', password: 'password123', role: 'customer' },
  { id: 'u-2', name: 'Vikram Sundaram', email: 'vikram.desk@queueless.in', password: 'password123', role: 'provider' },
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('ql_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('ql_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('ql_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ql_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ql_current_user');
    }
  }, [currentUser]);

  const register = ({ name, email, password, role }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = { id: `u-${Date.now()}`, name, email, password, role };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { ok: true, user: newUser };
  };

  const login = ({ email, password, role }) => {
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password &&
        u.role === role
    );
    if (!found) {
      return { ok: false, error: 'Invalid email, password, or selected role.' };
    }
    setCurrentUser(found);
    return { ok: true, user: found };
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}