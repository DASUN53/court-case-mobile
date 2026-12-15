import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/api/auth';
import { ApiError, setMemoryAuthToken } from '@/api/client';
import { STORAGE_KEYS } from '@/constants/config';
import { User, LoginPayload, RegisterPayload, UserRole } from '@/types/user';
import { setUnauthorizedHandler } from '@/src/api/session-events';
import { unregisterDeviceFromPush } from '@/src/notifications/push';
import { deleteStorageItem, getStorageItem, setStorageItem } from '@/src/utils/storage';
import { offlineLoginUser, offlineRegisterUser } from '@/src/utils/offlineAuth';

export interface LoginOptions {
    keepSignedIn?: boolean;
    requiredRole?: UserRole;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (payload: LoginPayload, options?: LoginOptions) => Promise<User>;
    register: (payload: RegisterPayload) => Promise<User>;
    logout: () => Promise<void>;
    selectedPortalRole: 'lawyer' | 'client';
    setSelectedPortalRole: (role: 'lawyer' | 'client') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const router = useRouter();
    const queryClient = useQueryClient();
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedPortalRole, setSelectedPortalRole] = useState<'lawyer' | 'client'>('lawyer');

    // Load existing session on app startup
    useEffect(() => {
        const loadSession = async () => {
            try {
                const storedToken = await getStorageItem(STORAGE_KEYS.AUTH_TOKEN);
                const storedUser = await getStorageItem(STORAGE_KEYS.USER_DATA);

                if (storedToken && storedUser) {
                    setMemoryAuthToken(storedToken);
                    setToken(storedToken);
                    const parsedUser = JSON.parse(storedUser) as User;
                    setUser(parsedUser);

                    // Refresh profile in the background when backed by a real server session
                    if (!storedToken.startsWith('offline_session_')) {
                        authApi.getMe().then((fresh) => {
                            if (fresh) {
                                setUser((prev) => ({ ...(prev as User), ...fresh }));
                                setStorageItem(
                                    STORAGE_KEYS.USER_DATA,
                                    JSON.stringify({ ...parsedUser, ...fresh })
                                );
                            }
                        });
                    }
                }
            } catch (err) {
                console.warn('Failed to restore session:', err);
            } finally {
                setIsLoading(false);
            }
        };
        loadSession();
    }, []);

    const routeUserByRole = (userType: UserRole) => {
        if (userType === 'LAWYER') {
            router.replace('/(lawyer)' as any);
        } else {
            router.replace('/(client)' as any);
        }
    };

    const login = async (payload: LoginPayload, options?: LoginOptions): Promise<User> => {
        setIsLoading(true);
        try {
            let authenticatedUser: User | undefined;
            let receivedToken = 'session_active';

            try {
                const res = await authApi.login(payload);
                if (!res.user) {
                    throw new Error(res.error || 'Invalid username or password.');
                }
                authenticatedUser = res.user;
                receivedToken = res.token || 'session_active';
            } catch (err) {
                const apiErr = err as ApiError;
                // Only fall back to local authorized credential store if backend server is unreachable
                if (apiErr?.isNetworkError) {
                    const localResult = await offlineLoginUser(payload);
                    authenticatedUser = localResult.user;
                    receivedToken = localResult.token;
                } else {
                    throw err;
                }
            }

            if (options?.requiredRole && authenticatedUser.user_type !== options.requiredRole) {
                throw new Error(
                    'Unauthorized access: this portal is restricted to verified Lawyer accounts.'
                );
            }

            setMemoryAuthToken(receivedToken);

            if (options?.keepSignedIn !== false) {
                await setStorageItem(STORAGE_KEYS.AUTH_TOKEN, receivedToken);
                await setStorageItem(STORAGE_KEYS.USER_DATA, JSON.stringify(authenticatedUser));
            } else {
                await deleteStorageItem(STORAGE_KEYS.AUTH_TOKEN);
                await deleteStorageItem(STORAGE_KEYS.USER_DATA);
            }

            setToken(receivedToken);
            setUser(authenticatedUser);

            // Automatically route according to authorized role
            routeUserByRole(authenticatedUser.user_type);
            return authenticatedUser;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (payload: RegisterPayload): Promise<User> => {
        setIsLoading(true);
        try {
            let registeredUser: User | undefined;
            let receivedToken = 'session_active';

            try {
                const res = await authApi.register(payload);
                if (!res.user) {
                    throw new Error(res.error || 'Registration failed');
                }
                registeredUser = res.user;
                receivedToken = res.token || 'session_active';
            } catch (err) {
                const apiErr = err as ApiError;
                // Fall back to local authorized account registry when backend server is unreachable
                if (apiErr?.isNetworkError) {
                    const localResult = await offlineRegisterUser(payload);
                    registeredUser = localResult.user;
                    receivedToken = localResult.token;
                } else {
                    throw err;
                }
            }

            setMemoryAuthToken(receivedToken);
            await setStorageItem(STORAGE_KEYS.AUTH_TOKEN, receivedToken);
            await setStorageItem(STORAGE_KEYS.USER_DATA, JSON.stringify(registeredUser));

            setToken(receivedToken);
            setUser(registeredUser);

            routeUserByRole(registeredUser.user_type);
            return registeredUser;
        } finally {
            setIsLoading(false);
        }
    };

    const clearSession = async () => {
        setMemoryAuthToken(null);
        await deleteStorageItem(STORAGE_KEYS.AUTH_TOKEN);
        await deleteStorageItem(STORAGE_KEYS.USER_DATA);
        setToken(null);
        setUser(null);
        queryClient.clear();
    };

    // The API client reports 401s here so an expired/revoked session returns the user to sign-in.
    useEffect(() => {
        setUnauthorizedHandler(() => {
            clearSession().then(() => router.replace('/(auth)/login' as any));
        });
        return () => setUnauthorizedHandler(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const logout = async () => {
        await unregisterDeviceFromPush();
        await authApi.logout();
        await clearSession();
        router.replace('/(auth)/login' as any);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isLoading,
                isAuthenticated: !!user,
                login,
                register,
                logout,
                selectedPortalRole,
                setSelectedPortalRole,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
