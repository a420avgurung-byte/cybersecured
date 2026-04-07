import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  User 
} from 'firebase/auth';
import { 
  doc, 
  onSnapshot, 
  setDoc, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { auth, db } from './firebase';

interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  points: number;
  badges: string[];
  completedLessons: string[];
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  updateProgress: (lessonId: string, pointsToAdd: number, badgeId?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Test connection
        try {
          await getDocFromServer(doc(db, 'users', firebaseUser.uid));
        } catch (e) {
          console.error("Firebase connection test failed", e);
        }

        // Listen to profile
        const userRef = doc(db, 'users', firebaseUser.uid);
        const unsubProfile = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            // Initialize profile
            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName,
              email: firebaseUser.email,
              points: 0,
              badges: [],
              completedLessons: []
            };
            setDoc(userRef, {
              ...newProfile,
              createdAt: serverTimestamp()
            });
          }
        }, (error) => {
          console.error("Profile sync error:", error);
        });

        return () => unsubProfile();
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateProgress = async (lessonId: string, pointsToAdd: number, badgeId?: string) => {
    if (!user || !profile) return;

    const userRef = doc(db, 'users', user.uid);
    const newCompletedLessons = profile.completedLessons.includes(lessonId) 
      ? profile.completedLessons 
      : [...profile.completedLessons, lessonId];
    
    const newBadges = badgeId && !profile.badges.includes(badgeId)
      ? [...profile.badges, badgeId]
      : profile.badges;

    await setDoc(userRef, {
      ...profile,
      points: profile.points + pointsToAdd,
      completedLessons: newCompletedLessons,
      badges: newBadges
    }, { merge: true });
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, logout, updateProgress }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
