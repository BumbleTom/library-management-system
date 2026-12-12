import { useState } from 'react';

function RegisterPage() {
  const [name, setName] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch(
      `${import.meta.env.VITE_API_URL}/auth/register`,
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },

        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        placeholder="Name"
      />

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
        Register
      </button>
    </form>
  );
}

export default RegisterPage;