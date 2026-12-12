import { useState } from 'react';

function LoginPage() {
  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/auth/login`,
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data =
      await response.json();

    localStorage.setItem(
      'token',
      data.access_token
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
        placeholder="Password"
      />

      <button type="submit">
        Login
      </button>
    </form>
  );
}

export default LoginPage;