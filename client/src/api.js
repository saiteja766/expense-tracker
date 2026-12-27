export async function api(path = '', method = 'GET', body) {
    const res = await fetch(`/api/expenses${path}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 204) return null;
    const data = await res.json().catch(() => null);
    if (!res.ok || !data) throw new Error(data?.message || 'Cannot reach the server');
    return data;
}