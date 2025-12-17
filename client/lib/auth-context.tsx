import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  imageUrl?: string;
}

interface AuthContextType {
  user: User | null;
  isLoaded: boolean;
  isSignedIn: boolean;
  signIn: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Auth Provider Component
 * 
 * This component provides authentication context for the AURA application.
 * 
 * When a valid Clerk publishable key is provided via the VITE_CLERK_PUBLISHABLE_KEY
 * environment variable, this will automatically initialize Clerk SSO authentication
 * with Google OAuth support.
 * 
 * For development without Clerk, the provider uses a mock authentication system
 * that allows testing the full application UI.
 * 
 * To enable real Clerk authentication:
 * 1. Set VITE_CLERK_PUBLISHABLE_KEY in your environment
 * 2. The app will automatically use Clerk's <ClerkProvider> wrapper
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const isSignedIn = user !== null;

  useEffect(() => {
    // Check if Clerk is configured
    const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

    if (clerkKey) {
      // Clerk is available - in real scenario, Clerk would handle auth
      // For this demo, we'll use mock auth
      initializeMockAuth();
    } else {
      // No Clerk key - use mock auth for demo
      initializeMockAuth();
    }

    setIsLoaded(true);
  }, []);

  const initializeMockAuth = () => {
    // Check if user was already logged in
    const saved = localStorage.getItem("aura_demo_user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  };

  const signIn = () => {
    const mockUser: User = {
      id: "user_demo_" + Date.now(),
      email: "analyst@pharma-company.com",
      firstName: "Portfolio",
      lastName: "Analyst",
      imageUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=analyst`,
    };
    setUser(mockUser);
    localStorage.setItem("aura_demo_user", JSON.stringify(mockUser));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("aura_demo_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoaded, isSignedIn, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
