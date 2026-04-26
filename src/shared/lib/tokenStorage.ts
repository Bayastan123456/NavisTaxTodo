import * as SecureStore from 'expo-secure-store';

const KEYS = { access: 'access_token', refresh: 'refresh_token' };

export const tokenStorage = {
    save: async (access: string, refresh = '') => {
        await SecureStore.setItemAsync(KEYS.access, access);
        if (refresh) await SecureStore.setItemAsync(KEYS.refresh, refresh);
    },
    getAccess: () => SecureStore.getItemAsync(KEYS.access),
    getRefresh: () => SecureStore.getItemAsync(KEYS.refresh),
    clear: async () => {
        await SecureStore.deleteItemAsync(KEYS.access);
        await SecureStore.deleteItemAsync(KEYS.refresh);
    },
};
