/**
 * Reference Snippet: Zero-Dependency Telegram initData HMAC-SHA256 Verifier (Web Crypto API)
 * Runs natively inside Cloudflare Pages Functions / Workers without Node crypto polyfills.
 */
export async function verifyTelegramInitData(initDataRaw, botToken) {
    if (!initDataRaw || !botToken) return { valid: false, reason: 'missing_credentials' };
    const params = new URLSearchParams(initDataRaw);
    const receivedHash = params.get('hash');
    if (!receivedHash) return { valid: false, reason: 'missing_hash' };

    const pairs = [];
    for (const [k, v] of params.entries()) {
        if (k !== 'hash') pairs.push([k, v]);
    }
    pairs.sort((a, b) => a[0].localeCompare(b[0]));
    const dataCheckString = pairs.map(([k, v]) => `${k}=${v}`).join('\n');

    const enc = new TextEncoder();
    const secretKey = await crypto.subtle.importKey(
        'raw',
        enc.encode('WebAppData'),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const secretHash = await crypto.subtle.sign('HMAC', secretKey, enc.encode(botToken));
    const checkKey = await crypto.subtle.importKey(
        'raw',
        secretHash,
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const sigBuffer = await crypto.subtle.sign('HMAC', checkKey, enc.encode(dataCheckString));
    const computedHex = [...new Uint8Array(sigBuffer)]
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

    if (computedHex !== receivedHash) {
        return { valid: false, reason: 'hmac_mismatch' };
    }

    const userJson = params.get('user');
    return {
        valid: true,
        authDate: Number(params.get('auth_date') || 0),
        user: userJson ? JSON.parse(userJson) : null
    };
}
