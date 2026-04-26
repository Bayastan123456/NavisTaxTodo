const BASE_URL = 'https://ego.kg/api';

const post = async (path: string, body: object, token?: string) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${BASE_URL}${path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || data?.detail || data?.message || 'Ошибка запроса');
    return data;
};

const patch = async (path: string, body: object, token: string) => {
    const res = await fetch(`${BASE_URL}${path}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || data?.detail || data?.message || 'Ошибка запроса');
    return data;
};

export const authApi = {
    sendCode: (phone: string) =>
        post('/users/send-code/', { phone }),

    verifyCode: (phone: string, code: string) =>
        post('/users/verify-code/', { phone, code }),

    updateProfile: (name: string, token: string) =>
        patch('/users/profile-update/', { first_name: name }, token),

    logout: (token: string) =>
        post('/users/logout/profile', {}, token),
};