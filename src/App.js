import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AppRoutes from './routes/AppRoutes';
import { BooksProvider } from './context/BooksContext';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider>
      <BooksProvider>
        <Router>
          <Layout>
            <AppRoutes />
          </Layout>
        </Router>
      </BooksProvider>
    </UserProvider>
  );
}

export default App;