import { createBrowserRouter } from 'react-router-dom';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import SaleNew from '@/pages/SaleNew';

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: <Dashboard />,
    children: [
      { path: 'sale/new', element: <SaleNew /> },
    ],
  },
]);