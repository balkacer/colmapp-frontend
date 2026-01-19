// src/pages/Login.tsx
import { useState } from 'react';
import { useLogin } from '../modules/auth/hooks';
import { useAuth } from '../modules/auth/context';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const { login: loginContext } = useAuth();
  const loginMutation = useLogin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await loginMutation.mutateAsync({
        email,
        password,
      });

      loginContext(data);
      navigate('/');
    } catch (err) {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h1 style={styles.title}>ColmApp</h1>
        <p style={styles.subtitle}>Frekao 🍦</p>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          style={styles.button}
        >
          {loginMutation.isPending ? 'Ingresando…' : 'Entrar'}
        </button>
      </form>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f8f8f8',
  },
  card: {
    width: 320,
    padding: 24,
    background: '#fff',
    borderRadius: 8,
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  title: {
    textAlign: 'center',
    margin: 0,
    fontSize: 28,
  },
  subtitle: {
    textAlign: 'center',
    margin: 0,
    color: '#888',
  },
  input: {
    padding: 10,
    fontSize: 16,
  },
  button: {
    padding: 12,
    fontSize: 16,
    background: '#111',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    marginTop: 8,
  },
  error: {
    color: 'red',
    fontSize: 14,
    textAlign: 'center',
  },
};

export default Login;