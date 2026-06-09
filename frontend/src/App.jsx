import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Paymentstatus from './pages/Paymentstatus';
import Profile from './pages/Profile';
import Chat from "./pages/Chat";
import FloatingChatbot from "./components/FloatingChatbot";
import './index.css';


function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="categories" element={<Categories />} />
            <Route path="paymentstatus" element={<Paymentstatus />} />
            <Route path="profile" element={<Profile />} />
            <Route path="/chatbot" element={<Chat />} />
          </Route>
          
        </Routes>
        <FloatingChatbot />
      </AuthProvider>
    </Router>
  );
}

export default App;
