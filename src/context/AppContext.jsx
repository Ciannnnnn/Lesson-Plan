import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ACCOUNTS,
  INITIAL_DLLS,
  SCHOOL_DEFAULTS,
} from '../data/dllTemplates';

const STORAGE_KEYS = {
  user: 'deped_lp_user_v3',
  accounts: 'deped_lp_accounts_v3',
  dlls: 'deped_lp_dlls_v3',
  reminders: 'deped_lp_reminders_v3',
  settings: 'deped_lp_settings_v3',
};

const AppContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => readStorage(STORAGE_KEYS.user, null));
  const [accounts, setAccounts] = useState(() => readStorage(STORAGE_KEYS.accounts, INITIAL_ACCOUNTS));
  const [dlls, setDlls] = useState(() => readStorage(STORAGE_KEYS.dlls, INITIAL_DLLS));
  const [reminders, setReminders] = useState(() => readStorage(STORAGE_KEYS.reminders, {}));
  const [schoolSettings, setSchoolSettings] = useState(() =>
    readStorage(STORAGE_KEYS.settings, {
      ...SCHOOL_DEFAULTS,
      deadlineNote: 'Every Friday, 5:00 PM',
    })
  );
  const [activeWeek, setActiveWeek] = useState(schoolSettings.currentWeek || SCHOOL_DEFAULTS.currentWeek);

  const teachers = useMemo(
    () => accounts.filter((a) => a.role === 'teacher'),
    [accounts]
  );

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
    } catch {
      // ignore
    }
  }, [accounts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.dlls, JSON.stringify(dlls));
    } catch {
      // ignore
    }
  }, [dlls]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reminders, JSON.stringify(reminders));
    } catch {
      // ignore
    }
  }, [reminders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(schoolSettings));
    } catch {
      // ignore
    }
  }, [schoolSettings]);

  function login(emailInput, passwordInput) {
    const email = emailInput.trim().toLowerCase();
    const password = passwordInput;

    const match = accounts.find((a) => a.email.toLowerCase() === email);
    if (!match || match.password !== password) {
      return { ok: false, error: 'Invalid email/username or password.' };
    }
    if (match.active === false) {
      return { ok: false, error: 'This account has been deactivated by the administrator.' };
    }

    const sessionUser = {
      id: match.id,
      role: match.role,
      name: match.name,
      email: match.email,
      department: match.department,
      gradeLevel: match.gradeLevel,
      section: match.section,
    };
    setCurrentUser(sessionUser);
    return { ok: true, user: sessionUser };
  }

  function logout() {
    setCurrentUser(null);
  }

  // ---- Account Management (Admin) ----
  function createAccount(input) {
    const email = input.email.trim().toLowerCase();
    const newAccount = {
      id: `acc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: input.name.trim(),
      email,
      password: input.password || '123456',
      role: input.role === 'admin' ? 'admin' : 'teacher',
      department: input.role === 'admin' ? 'Administration' : input.department,
      gradeLevel: input.role === 'admin' ? 'All Grades' : input.gradeLevel,
      section: input.section?.trim() || (input.role === 'admin' ? 'Admin Office' : 'TBA'),
      active: true,
      createdAt: new Date().toISOString(),
    };
    setAccounts((prev) => [...prev, newAccount]);
    return newAccount;
  }

  function updateAccount(id, updates) {
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== id) return acc;
        const nextEmail = updates.email !== undefined ? updates.email.trim().toLowerCase() : acc.email;
        const nextRole = updates.role || acc.role;
        return {
          ...acc,
          ...updates,
          email: nextEmail,
          name: updates.name !== undefined ? updates.name.trim() : acc.name,
          role: nextRole,
          department:
            nextRole === 'admin'
              ? updates.department || 'Administration'
              : updates.department || acc.department,
          gradeLevel:
            nextRole === 'admin'
              ? 'All Grades'
              : updates.gradeLevel || acc.gradeLevel,
        };
      })
    );

    if (currentUser?.id === id) {
      setCurrentUser((prev) => ({
        ...prev,
        name: updates.name !== undefined ? updates.name.trim() : prev.name,
        email: updates.email !== undefined ? updates.email.trim().toLowerCase() : prev.email,
        department: updates.department || prev.department,
        gradeLevel: updates.gradeLevel || prev.gradeLevel,
      }));
    }
  }

  function resetAccountPassword(id, newPassword) {
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === id ? { ...acc, password: newPassword } : acc))
    );
  }

  function toggleAccountActive(id) {
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === id ? { ...acc, active: acc.active === false } : acc))
    );
  }

  function deleteAccount(id) {
    setAccounts((prev) => prev.filter((acc) => acc.id !== id));
  }

  // ---- DLL Management ----
  function saveDll(dllData) {
    const updated = {
      ...dllData,
      updatedAt: new Date().toISOString(),
    };
    setDlls((prev) => {
      const exists = prev.some((d) => d.id === updated.id);
      if (exists) {
        return prev.map((d) => (d.id === updated.id ? updated : d));
      }
      return [updated, ...prev];
    });
    return updated;
  }

  function submitDll(dllData) {
    const submitted = {
      ...dllData,
      status: 'Pending Review',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setDlls((prev) => {
      const exists = prev.some((d) => d.id === submitted.id);
      if (exists) {
        return prev.map((d) => (d.id === submitted.id ? submitted : d));
      }
      return [submitted, ...prev];
    });
    return submitted;
  }

  function deleteDll(id) {
    setDlls((prev) => prev.filter((d) => d.id !== id));
  }

  function reviewDll(id, status, adminRemarks) {
    setDlls((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        return {
          ...d,
          status,
          adminRemarks: adminRemarks.trim(),
          reviewedAt: new Date().toISOString(),
          reviewedBy: currentUser?.name || 'Admin',
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }

  // ---- Side Comments (Admin -> Teacher & Resolve) ----
  function addSideComment(dllId, { section, day, text }) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const comment = {
      id: `sc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      section: section || 'General',
      day: day || 'All Days',
      author: currentUser?.name || 'Administrator',
      authorEmail: currentUser?.email || 'admin',
      authorRole: currentUser?.role || 'admin',
      text: trimmed,
      createdAt: new Date().toISOString(),
      resolved: false,
    };

    setDlls((prev) =>
      prev.map((d) => {
        if (d.id !== dllId) return d;
        return {
          ...d,
          sideComments: [...(d.sideComments || []), comment],
          updatedAt: new Date().toISOString(),
        };
      })
    );
    return comment;
  }

  function toggleResolveComment(dllId, commentId) {
    setDlls((prev) =>
      prev.map((d) => {
        if (d.id !== dllId) return d;
        return {
          ...d,
          sideComments: (d.sideComments || []).map((c) =>
            c.id === commentId ? { ...c, resolved: !c.resolved } : c
          ),
        };
      })
    );
  }

  function deleteSideComment(dllId, commentId) {
    setDlls((prev) =>
      prev.map((d) => {
        if (d.id !== dllId) return d;
        return {
          ...d,
          sideComments: (d.sideComments || []).filter((c) => c.id !== commentId),
        };
      })
    );
  }

  function sendReminder(teacherEmail, week) {
    const key = `${teacherEmail.toLowerCase()}__w${week}`;
    setReminders((prev) => ({
      ...prev,
      [key]: new Date().toISOString(),
    }));
  }

  function updateSchoolSettings(updates) {
    setSchoolSettings((prev) => ({ ...prev, ...updates }));
    if (updates.currentWeek) {
      setActiveWeek(Number(updates.currentWeek));
    }
  }

  const value = {
    currentUser,
    accounts,
    teachers,
    dlls,
    reminders,
    schoolSettings,
    activeWeek,
    setActiveWeek,
    login,
    logout,
    createAccount,
    updateAccount,
    resetAccountPassword,
    toggleAccountActive,
    deleteAccount,
    saveDll,
    submitDll,
    deleteDll,
    reviewDll,
    addSideComment,
    toggleResolveComment,
    deleteSideComment,
    sendReminder,
    updateSchoolSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
