(async () => {
  const base = 'http://localhost:8080';
  try {
    const accounts = [
      { email: 'bookmysquad0@gmail.com', label: 'admin' },
      { email: 'vendor@bookmysquad.in', label: 'vendor' },
      { email: 'customer@bookmysquad.in', label: 'user' },
    ];
    for (const a of accounts) {
      console.log('\n--- Attempting login for', a.label, a.email);
      const loginRes = await fetch(base + '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: a.email, password: 'Infinity@123' }),
      });
      const loginText = await loginRes.text();
      console.log('Login status:', loginRes.status);
      console.log('Login body:', loginText);
      const setCookie = loginRes.headers.get('set-cookie') || loginRes.headers.get('Set-Cookie');
      console.log('Set-Cookie header:', setCookie);

      const cookieHeader = setCookie ? setCookie.split(',').map(s=>s.split(';')[0]).join('; ') : '';

      const meRes = await fetch(base + '/api/auth/me', {
        method: 'GET',
        headers: {
          Cookie: cookieHeader,
        },
      });
      console.log('/api/auth/me status:', meRes.status);
      const meBody = await meRes.text();
      console.log('/api/auth/me body:', meBody);
    }
  } catch (e) {
    console.error('Error:', e);
  }
})();
