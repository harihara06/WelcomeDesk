import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import { ConfigProvider } from 'antd';

createRoot(document.getElementById('root')).render(
  <ConfigProvider
    theme={{
      token: {
        fontFamily: 'Satoshi, sans-serif',
      },
    }}
  >
    <AppRoutes />
  </ConfigProvider>,
);
