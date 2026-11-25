import { createContext, useContext, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import type { Profile, AccountRole } from '@/lib/career';
export interface CareerAuth { user: User | null; profile: Profile | null; role: AccountRole | null; loading: boolean; refresh: () => Promise<void>; }
export const AuthContext = createContext<CareerAuth>({user:null,profile:null,role:null,loading:true,refresh:async()=>{}});
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({value,children}:{value:CareerAuth;children:ReactNode}) { return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>; }