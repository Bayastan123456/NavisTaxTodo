import {create} from 'zustand';
import {authApi} from '../../shared/api/authApi';
import {tokenStorage} from '../../shared/lib/tokenStorage';

interface AuthState {
    isAuth: boolean;
    isLoading: boolean;
    error: string | null;
    phone: string;
    accessToken: string | null;

    setPhone: (phone: string) => void;
    clearError: () => void;
    initAuth: () => Promise<void>;

    sendCode: (phone: string) => Promise<void>;
    verifyCode: (phone: string, code: string) => Promise<{ isNewUser: boolean }>;
    updateProfile: (name: string) => Promise<void>;
    logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    isAuth: false,
    isLoading: false,
    error: null,
    phone: '',
    accessToken: null,

    setPhone: (phone) => set({phone}),
    clearError: () => set({error: null}),

    initAuth: async () => {
        const token = await tokenStorage.getAccess();
        if (token) set({isAuth: true, accessToken: token});
    },

    sendCode: async (phone) => {
        set({isLoading: true, error: null});
        try {
            await authApi.sendCode(phone);
            set({phone, isLoading: false});
        } catch (e: any) {
            set({isLoading: false, error: e.message});
            throw e;
        }
    },

    verifyCode: async (phone, code) => {
        set({isLoading: true, error: null});
        try {
            const data = await authApi.verifyCode(phone, code);

            const access = data.access ?? data.token ?? data.access_token ?? '';
            const refresh = data.refresh ?? data.refresh_token ?? '';
            const isNewUser = Boolean(data.is_new_user ?? data.new_user ?? !data?.first_name);
            await tokenStorage.save(access, refresh);
            set({accessToken: access, isLoading: false});

            if (!isNewUser) set({isAuth: true});

            return {isNewUser};
        } catch (e: any) {
            set({isLoading: false, error: e.message});
            throw e;
        }
    },

    updateProfile: async (name) => {
        set({isLoading: true, error: null});
        try {
            const token = get().accessToken ?? '';
            await authApi.updateProfile(name, token);
            set({isAuth: true, isLoading: false});
        } catch (e: any) {
            set({isLoading: false, error: e.message});
            throw e;
        }
    },

    logout: async () => {
        const token = get().accessToken;
        if (token) await authApi.logout(token).catch(() => {
        });
        await tokenStorage.clear();
        set({isAuth: false, accessToken: null, phone: '', error: null});
    },
}));