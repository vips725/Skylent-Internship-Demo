import { createContext, useContext, useState, ReactNode } from "react";

export interface AdminUser {
  name: string;
  email: string;
  role: "Super Admin";
  avatarUrl: string;
}

interface AdminContextType {
  admin: AdminUser | null;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
}

const AdminContext = createContext<AdminContextType | null>(null);

const ADMIN_CREDS = { email: "admin@learnverse.io", password: "admin123" };

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  const adminLogin = (email: string, password: string): boolean => {
    if (email === ADMIN_CREDS.email && password === ADMIN_CREDS.password) {
      setAdmin({
        name: "Admin",
        email,
        role: "Super Admin",
        avatarUrl: "https://ui-avatars.com/api/?name=Admin&background=4f46e5&color=fff",
      });
      return true;
    }
    return false;
  };

  const adminLogout = () => setAdmin(null);

  return (
    <AdminContext.Provider value={{ admin, adminLogin, adminLogout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
