import React from 'react';
import { ConfigProvider, theme } from 'antd';
import LoginPage from './pages/login'
import AppRouter from './components/router'

const App = () => (
  <ConfigProvider
    theme={{
      algorithm: theme.darkAlgorithm,
    }}
  >
  <AppRouter />
  </ConfigProvider>
);

export default App;