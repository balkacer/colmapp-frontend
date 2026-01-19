// src/components/layout/Header.tsx
import { useAuth } from '../../modules/auth/context';
import { Button } from '../ui/button';

const Header = () => {
    const { user } = useAuth();

    return (
        <header style={styles.header}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={styles.user}>Bienvenido, {user?.name}</span>
            </div>

            <div style={styles.actions}>
                <Button variant='primary'>
                    Nueva Venta
                </Button>
            </div>
        </header>
    );
};

export default Header;

const styles: Record<string, React.CSSProperties> = {
    header: {
        height: 56,
        padding: '0 24px',
        background: '#0f172a',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #1f2937',
    },
    user: {
        color: '#aaa',
        marginLeft: 8,
    },
    actions: {
        display: 'flex',
        gap: 10,
    },
};