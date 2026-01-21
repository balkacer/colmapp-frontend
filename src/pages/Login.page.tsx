import { useState } from 'react';
import { useLogin } from '../modules/auth/hooks';
import { useAuth } from '../modules/auth/context';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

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
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent style={styles.card}>
            <h1 style={styles.title}>ColmApp</h1>
            <Input
              type="email"
              placeholder="Correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p style={styles.error}>{error}</p>}

            <Button
              type="submit"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? 'Ingresando…' : 'Entrar'}
            </Button>
          </CardContent>
        </Card>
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