export default function Login() {
  async function submit(formData: FormData) {
    const login = formData.get('login');
    const password = formData.get('password');
    const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + '/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ login, password })
    });
    if (res.ok) location.href = '/';
    else alert('Ошибка входа');
  }
  return (
    <main style={{maxWidth: 420, margin:'60px auto', fontFamily:'sans-serif'}}>
      <h1>Вход</h1>
      <form action={submit}>
        <input name="login" placeholder="Логин" defaultValue="admin" />
        <input type="password" name="password" placeholder="Пароль" defaultValue="admin" />
        <button type="submit">Войти</button>
      </form>
    </main>
  );
}