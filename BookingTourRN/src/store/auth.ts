import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'access_token';
const ROLE_KEY = 'user_role';

export const TokenStore = {
  save: async (token: string) => AsyncStorage.setItem(TOKEN_KEY, token),
  get: async (): Promise<string | null> => AsyncStorage.getItem(TOKEN_KEY),
  clear: async () => Promise.all([AsyncStorage.removeItem(TOKEN_KEY), AsyncStorage.removeItem(ROLE_KEY)]).then(() => undefined),
  saveRole: async (role: string) => AsyncStorage.setItem(ROLE_KEY, role),
  getRole: async (): Promise<string | null> => AsyncStorage.getItem(ROLE_KEY),
};
