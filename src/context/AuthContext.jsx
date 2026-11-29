import { createContext, useContext, useEffect, useState } from 'react';

const USERS_STORAGE_KEY = 'foodloop_demo_users';
const CURRENT_USER_STORAGE_KEY = 'foodloop_current_user';

const AuthContext = createContext(null);

// Lightweight browser-only check for MVP demo mode.
// NOTE: This is NOT real security hashing. Real password handling
// will be done by Firebase Authentication in a later phase.
function createDemoCheck(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) % 1000000007;
  }
  return `demo_${hash}_${value.length}`;
}

const DEFAULT_DEMO_USERS = [
  {
    id: 'demo-donor-1',
    name: 'GreenLeaf Kitchen',
    email: 'donor@foodloop.demo',
    role: 'Donor',
    isDemoAccount: true,
    demoPassCheck: createDemoCheck('demo1234'),
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'demo-receiver-1',
    name: 'CareBridge NGO',
    email: 'receiver@foodloop.demo',
    role: 'Receiver',
    isDemoAccount: true,
    demoPassCheck: createDemoCheck('demo1234'),
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

function readStorageJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorageJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function sanitizePublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isDemoAccount: Boolean(user.isDemoAccount),
    createdAt: user.createdAt,
  };
}

function getSeededUsers() {
  const existing = readStorageJSON(USERS_STORAGE_KEY, null);
  if (Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  writeStorageJSON(USERS_STORAGE_KEY, DEFAULT_DEMO_USERS);
  return DEFAULT_DEMO_USERS;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() =>
    readStorageJSON(CURRENT_USER_STORAGE_KEY, null)
  );

  useEffect(() => {
    getSeededUsers();
  }, []);

  const persistSession = (userRecord) => {
    const publicUser = sanitizePublicUser(userRecord);
    setCurrentUser(publicUser);
    writeStorageJSON(CURRENT_USER_STORAGE_KEY, publicUser);
    return publicUser;
  };

  const registerUser = ({ name, email, password, role }) => {
    const users = getSeededUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    const duplicate = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (duplicate) {
      return {
        ok: false,
        error:
          'An account with this email already exists in demo storage. Please log in instead.',
      };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: normalizedEmail,
      role,
      isDemoAccount: false,
      demoPassCheck: createDemoCheck(password),
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    writeStorageJSON(USERS_STORAGE_KEY, updatedUsers);

    const publicUser = persistSession(newUser);
    return { ok: true, user: publicUser };
  };

  const loginUser = ({ email, password, role }) => {
    const users = getSeededUsers();
    const normalizedEmail = email.trim().toLowerCase();

    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (!matchedUser) {
      return {
        ok: false,
        error:
          'No demo account found with this email. Please create an account or use Quick Demo Login below.',
      };
    }

    if (matchedUser.demoPassCheck !== createDemoCheck(password)) {
      return {
        ok: false,
        error:
          'Incorrect password for this demo account. Double-check your password or use Quick Demo Login.',
      };
    }

    if (role && matchedUser.role !== role) {
      return {
        ok: false,
        error: `This email is registered as a ${matchedUser.role}. Please select "${matchedUser.role}" as your role to continue.`,
      };
    }

    const publicUser = persistSession(matchedUser);
    return { ok: true, user: publicUser };
  };

  const loginAsDemo = (role) => {
    const users = getSeededUsers();
    let demoAccount = users.find(
      (u) => u.isDemoAccount && u.role === role
    );

    if (!demoAccount) {
      demoAccount = DEFAULT_DEMO_USERS.find((u) => u.role === role);
      if (demoAccount) {
        writeStorageJSON(USERS_STORAGE_KEY, [...users, demoAccount]);
      }
    }

    if (!demoAccount) {
      return { ok: false, error: 'Demo account could not be loaded.' };
    }

    const publicUser = persistSession(demoAccount);
    return { ok: true, user: publicUser };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        registerUser,
        loginUser,
        loginAsDemo,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}