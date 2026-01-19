import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { useState } from 'react';

const AppLayout = () => {
    const [collapsed, setCollapsed] = useState(false);

    const toggle = () => {
        const next = !collapsed;
        setCollapsed(next);
    };
    return (
        <div style={styles.container}>
            <Sidebar collapsed={collapsed} onToggle={toggle} />
            <div style={styles.mainContainer}>
                <Header />
                <main style={styles.main}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AppLayout;

const styles: Record<string, React.CSSProperties> = {
    container: {
        height: '100vh',
        display: 'flex',
    },
    main: {
        flex: 1,
        padding: 16,
        background: '#f5f5f5',
        overflow: 'auto',
    },
    mainContainer: { 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column' 
    }
};