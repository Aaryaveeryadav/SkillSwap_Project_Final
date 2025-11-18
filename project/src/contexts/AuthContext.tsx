// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, PersonalDetails, Message, VerificationStatus } from '../types';
import PersonalDetailsForm from '../components/auth/PersonalDetailsForm';
import { mockUsers } from '../data/mockData';
import { jwtDecode } from 'jwt-decode';

interface AuthContextType {
  currentUser: User | null;
  allUsers: User[];
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: (credential?: string) => Promise<void>;
  signup: (userData: Partial<User> & { password: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<void>;
  completeVerification: (details: PersonalDetails, mode: 'online' | 'offline' | 'both') => Promise<void>;
  updateMessages: (message: Message) => void;
  isLoading: boolean;
  showVerificationForm: boolean;
  setShowVerificationForm: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};

/* ---------------------------------------------------------
   Helper → Convert mock profile to User type
--------------------------------------------------------- */
const convertMockToUser = (profile: any): User => ({
  id: profile.id,
  name: profile.name,
  email: profile.email,
  avatar: profile.avatar,
  location: profile.location,
  rating: profile.rating,
  reviewCount: profile.reviewCount,
  joinedDate: profile.joinedDate,
  bio: profile.bio,
  skillsOffered: profile.skillsOffered || [],
  skillsWanted: profile.skillsWanted || [],
  availability: profile.availability || [],
  verified: profile.verified || false,
  isOnline: profile.isOnline || true,
  completedExchanges: profile.completedExchanges || 0,
  badges: profile.badges || [],
  verificationStatus: (profile.verificationStatus || 'pending') as VerificationStatus,
  learningMode: profile.learningMode || 'both',
  subscription: profile.subscription || 'free',
  phone: profile.phone || '',
  address: profile.address || '',
  idVerified: profile.idVerified || false,
  messages: profile.messages || []
});

/* ---------------------------------------------------------
   AuthProvider
--------------------------------------------------------- */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showVerificationForm, setShowVerificationForm] = useState(false);

  /* ---------------------------------------------------------
     Helper → Save users globally (needed for Google login)
  --------------------------------------------------------- */
  const saveAllUsers = (users: User[]) => {
    setAllUsers(users);
    localStorage.setItem("skillswap_users", JSON.stringify(users));
  };

  /* ---------------------------------------------------------
     Load initial user & user list
  --------------------------------------------------------- */
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("skillswap_users") || "[]");
    const storedCurrent = JSON.parse(localStorage.getItem("skillswap_current_user") || "null");

    setAllUsers(storedUsers.length ? storedUsers : mockUsers);

    if (storedCurrent) setCurrentUser(storedCurrent);

    setIsLoading(false);
  }, []);

  /* ---------------------------------------------------------
     Login (Mock)
  --------------------------------------------------------- */
  const login = async (email: string, password: string) => {
    setIsLoading(true);

    await new Promise(res => setTimeout(res, 500));

    const users = JSON.parse(localStorage.getItem("skillswap_users") || "[]");
    const found = users.find((u: User) => u.email === email);

    if (!found) {
      setIsLoading(false);
      throw new Error("Invalid email or password");
    }

    setCurrentUser(found);
    localStorage.setItem("skillswap_current_user", JSON.stringify(found));

    setIsLoading(false);
  };

  /* ---------------------------------------------------------
     Google Login (REAL TOKEN DECODE)
  --------------------------------------------------------- */
  const loginWithGoogle = async (credential?: string) => {
  setIsLoading(true);

  try {
    // 1️⃣ Get Google credential
    if (!credential) {
      const savedCredential = localStorage.getItem('google_credential');
      if (!savedCredential) {
        setIsLoading(false);
        throw new Error('Google credential not found.');
      }
      credential = savedCredential;
    }

    // 2️⃣ Decode Google token
    const decoded: any = jwtDecode(credential);

    const googleUser: User = {
      id: decoded.sub,
      name: decoded.name || 'Google User',
      email: decoded.email,
      avatar: decoded.picture,
      location: 'Unknown',
      rating: 0,
      reviewCount: 0,
      joinedDate: new Date().toISOString(),
      bio: '',
      skillsOffered: [],
      skillsWanted: [],
      availability: [],
      verified: false,
      isOnline: true,
      completedExchanges: 0,
      badges: [],
      verificationStatus: 'pending',
      learningMode: 'both',
      subscription: 'free',
      messages: [],
    };

    // 3️⃣ Load existing users from localStorage
    const existingUsers = JSON.parse(localStorage.getItem('skillswap_users') || '[]');

    const userExists = existingUsers.find((u: User) => u.email === googleUser.email);

    if (!userExists) {
      existingUsers.push(googleUser);
      localStorage.setItem('skillswap_users', JSON.stringify(existingUsers));
    }

    // 4️⃣ Set current user
    setCurrentUser(googleUser);

    // 5️⃣ Save in localStorage for persistence
    localStorage.setItem('skillswap_current_user', JSON.stringify(googleUser));

    // ⭐ NEW: Let App.tsx know the user should go to skill setup
    localStorage.setItem('skillswap_needs_skill_setup', 'true');

  } catch (error) {
    console.error('Google Login ERROR:', error);
  }

  // 6️⃣ VERY IMPORTANT: stop loading or App.tsx will stay stuck on Loading page
  setIsLoading(false);
};


  /* ---------------------------------------------------------
     Signup
  --------------------------------------------------------- */
  const signup = async (data: Partial<User> & { password: string }) => {
    setIsLoading(true);

    await new Promise(res => setTimeout(res, 800));

    const newUser: User = {
      id: crypto.randomUUID(),
      name: data.name!,
      email: data.email!,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
      location: "",
      rating: 0,
      reviewCount: 0,
      joinedDate: new Date().toISOString(),
      bio: "",
      skillsOffered: [],
      skillsWanted: [],
      availability: [],
      verified: false,
      isOnline: true,
      completedExchanges: 0,
      badges: [],
      verificationStatus: "pending",
      learningMode: "both",
      subscription: "free",
      messages: []
    };

    const users = [...allUsers, newUser];
    saveAllUsers(users);

    setCurrentUser(newUser);
    localStorage.setItem("skillswap_current_user", JSON.stringify(newUser));

    setIsLoading(false);
  };

  /* ---------------------------------------------------------
     Logout
  --------------------------------------------------------- */
  const logout = () => {
    localStorage.removeItem("skillswap_current_user");
    setCurrentUser(null);
  };

  /* ---------------------------------------------------------
     Update Profile
  --------------------------------------------------------- */
  const updateProfile = async (userData: Partial<User>) => {
    if (!currentUser) return;

    const updated: User = {
      ...currentUser,
      ...userData,
      skillsOffered: userData.skillsOffered ?? currentUser.skillsOffered,
      skillsWanted: userData.skillsWanted ?? currentUser.skillsWanted,
      availability: userData.availability ?? currentUser.availability
    };

    setCurrentUser(updated);
    localStorage.setItem("skillswap_current_user", JSON.stringify(updated));

    const users = allUsers.map(u => u.id === updated.id ? updated : u);
    saveAllUsers(users);
  };

  /* ---------------------------------------------------------
     Verification completion
  --------------------------------------------------------- */
  const completeVerification = async (details: PersonalDetails, mode: 'online' | 'offline' | 'both') => {
    if (!currentUser) return;

    const updated: User = {
      ...currentUser,
      personalDetails: details,
      verificationStatus: "verified",
      verified: true,
      learningMode: mode,
      phone: details.phoneNumber || currentUser.phone,
      address: details.address || currentUser.address,
      idVerified: true
    };

    setCurrentUser(updated);
    localStorage.setItem("skillswap_current_user", JSON.stringify(updated));

    const users = allUsers.map(u => u.id === updated.id ? updated : u);
    saveAllUsers(users);

    setShowVerificationForm(false);
  };

  /* ---------------------------------------------------------
     Messaging (simple local mock)
  --------------------------------------------------------- */
  const updateMessages = (msg: Message) => {
    console.log("Mock message:", msg);
  };

  const value = {
    currentUser,
    allUsers,
    login,
    loginWithGoogle,
    signup,
    logout,
    updateProfile,
    completeVerification,
    updateMessages,
    isLoading,
    showVerificationForm,
    setShowVerificationForm
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      {showVerificationForm && (
        <PersonalDetailsForm
          onComplete={completeVerification}
          onSkip={() => setShowVerificationForm(false)}
        />
      )}
    </AuthContext.Provider>
  );
};
