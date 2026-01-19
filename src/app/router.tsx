import { createBrowserRouter } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login.page';
import SaleNew from '../pages/SaleNew';
import { AuthGuard } from '../modules/auth/guard';
import AppLayout from '../components/layout/AppLayout';

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: (
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'sale/new', element: <SaleNew /> },
    ],
  },
]);