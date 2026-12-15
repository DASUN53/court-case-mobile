import { LoginPayload, RegisterPayload, User } from '@/types/user';
import { getStorageItem, setStorageItem } from './storage';

const OFFLINE_ACCOUNTS_KEY = 'judicia_offline_authorized_accounts_v1';

interface StoredLocalAccount {
  user: User;
  password: string;
}

const DEFAULT_LOCAL_ACCOUNTS: StoredLocalAccount[] = [
  {
    password: 'Lawyer@2026',
    user: {
      id: 'local-lawyer-001',
      email: 'john.perera@pereralaw.lk',
      full_name: 'John Perera',
      user_type: 'LAWYER',
      law_firm_id: 'perera-associates-col03',
      is_root_user: true,
    },
  },
];

async function readLocalAccounts(): Promise<StoredLocalAccount[]> {
  try {
    const raw = await getStorageItem(OFFLINE_ACCOUNTS_KEY);
    if (!raw) {
      await setStorageItem(
        OFFLINE_ACCOUNTS_KEY,
        JSON.stringify(DEFAULT_LOCAL_ACCOUNTS)
      );
      return DEFAULT_LOCAL_ACCOUNTS;
    }
    const parsed = JSON.parse(raw) as StoredLocalAccount[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_LOCAL_ACCOUNTS;
  } catch {
    return DEFAULT_LOCAL_ACCOUNTS;
  }
}

export async function offlineLoginUser(
  payload: LoginPayload
): Promise<{ user: User; token: string }> {
  const accounts = await readLocalAccounts();
  const normalizedEmail = payload.email.trim().toLowerCase();

  const match = accounts.find(
    (acc) => acc.user.email.toLowerCase() === normalizedEmail
  );

  if (!match || match.password !== payload.password) {
    throw new Error('Invalid username or password.');
  }

  return {
    user: match.user,
    token: `offline_session_${match.user.id}_${Date.now()}`,
  };
}

export async function offlineRegisterUser(
  payload: RegisterPayload
): Promise<{ user: User; token: string }> {
  const accounts = await readLocalAccounts();
  const normalizedEmail = payload.email.trim().toLowerCase();

  const exists = accounts.some(
    (acc) => acc.user.email.toLowerCase() === normalizedEmail
  );
  if (exists) {
    throw new Error('An account with this email already exists.');
  }

  const newUser: User = {
    id: `local-${payload.role}-${Date.now()}`,
    email: normalizedEmail,
    full_name: payload.fullName.trim(),
    user_type: payload.role === 'lawyer' ? 'LAWYER' : 'CLIENT',
    law_firm_id: payload.firmName ? payload.firmName.trim() : null,
    is_root_user: false,
  };

  const updated = [{ user: newUser, password: payload.password }, ...accounts];
  await setStorageItem(OFFLINE_ACCOUNTS_KEY, JSON.stringify(updated));

  return {
    user: newUser,
    token: `offline_session_${newUser.id}_${Date.now()}`,
  };
}
