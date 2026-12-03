import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const USERS_STORAGE_KEY = 'fieldify-registered-users';
const SESSION_STORAGE_KEY = 'fieldify-current-user';

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readJsonStorage(USERS_STORAGE_KEY, []));
  const [currentUser, setCurrentUser] = useState(() => readJsonStorage(SESSION_STORAGE_KEY, null));

  const registerUser = (userData) => {
    const normalizedUsername = userData.username.trim().toLowerCase();
    const normalizedEmail = userData.email.trim().toLowerCase();

    const duplicateUsername = users.find(
      (item) => item.username.toLowerCase() === normalizedUsername
    );
    if (duplicateUsername) {
      return { ok: false, field: 'username', message: 'This username is already taken.' };
    }

    const duplicateEmail = users.find(
      (item) => item.email.toLowerCase() === normalizedEmail
    );
    if (duplicateEmail) {
      return { ok: false, field: 'email', message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      username: userData.username.trim(),
      email: userData.email.trim(),
      password: userData.password,
      dob: userData.dob,
      city: userData.city,
      gender: userData.gender,
      createdAt: new Date().toISOString(),
    };

    const nextUsers = [...users, newUser];
    setUsers(nextUsers);
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    } catch {
      // Ignore storage quota errors
    }

    return { ok: true, user: newUser };
  };

  const loginUser = ({ username, password }) => {
    const cleanUsername = username.trim();
    const matchedUser = users.find(
      (item) => item.username.toLowerCase() === cleanUsername.toLowerCase()
    );

    if (matchedUser && matchedUser.password !== password) {
      return {
        ok: false,
        field: 'password',
        message: 'Incorrect password for this registered account.',
      };
    }

    const sessionProfile = matchedUser
      ? {
          id: matchedUser.id,
          username: matchedUser.username,
          email: matchedUser.email,
          city: matchedUser.city,
          gender: matchedUser.gender,
        }
      : {
          id: `guest-${Date.now()}`,
          username: cleanUsername,
          email: `${cleanUsername.toLowerCase()}@fieldify.sport`,
          city: 'Jakarta Selatan',
          gender: 'Member',
        };

    setCurrentUser(sessionProfile);
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionProfile));
    } catch {
      // Ignore storage quota errors
    }

    return { ok: true, user: sessionProfile };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const value = useMemo(
    () => ({
      users,
      currentUser,
      isAuthenticated: Boolean(currentUser),
      registerUser,
      loginUser,
      logoutUser,
    }),
    [users, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
