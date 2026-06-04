import { createContext, useContext, ReactNode } from "react";

export interface User {
  name: string;
  email: string;
  joined: string;
  streak: number;
  certificatesEarned: number;
  avatarUrl: string;
  bio: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

const demoUser: User = {
  name: "Alex Johnson",
  email: "alex@learnverse.io",
  joined: "Jan 2025",
  streak: 12,
  certificatesEarned: 3,
  avatarUrl: "https://ui-avatars.com/api/?name=Alex+Johnson&background=random",
  bio: "Lifelong learner. Passionate about frontend development and UI/UX design.",
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Always logged in as demo user — no auth required
  const user: User = demoUser;

  const login = (_email: string) => {
    // no-op in demo mode
  };

  const logout = () => {
    // no-op in demo mode
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
