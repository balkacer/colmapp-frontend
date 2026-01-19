import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.grid}>
      <Card
        title="Nueva Venta 🍦"
        onClick={() => navigate('/sale/new')}
      />
      <Card
        title="Ventas"
        onClick={() => navigate('/sales')}
      />
      <Card
        title="Caja 💰"
        onClick={() => navigate('/cash')}
      />
      <Card
        title="Reportes 📊"
        onClick={() => navigate('/reports')}
      />
    </div>
  );
};

export default Dashboard;

const Card = ({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) => (
  <div style={styles.card} onClick={onClick}>
    {title}
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 16,
  },
  card: {
    background: '#fff',
    padding: 24,
    fontSize: 18,
    textAlign: 'center',
    cursor: 'pointer',
    borderRadius: 8,
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
};