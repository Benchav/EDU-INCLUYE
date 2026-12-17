import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import AppLayout from './components/AppLayout';
import ScrollToTop from './components/ScrollToTop';
import Toaster from './components/Toaster';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Curso from './pages/Curso';
import Leccion from './pages/Leccion';
import Glosario from './pages/Glosario';
import Contacto from './pages/Contacto';
import Practica from './pages/Practica';
import Recursos from './pages/Recursos';
import Perfil from './pages/Perfil';
import NotFound from './pages/NotFound';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}

function PublicRoute({ children }) {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/home" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/login" element={<Navigate to="/" replace />} />

      <Route element={<PrivateRoute><AppLayout /></PrivateRoute>}>
        <Route path="/home" element={<Home />} />
        <Route path="/glosario" element={<Glosario />} />
        <Route path="/curso" element={<Curso />} />
        <Route path="/curso/:leccionId" element={<Leccion />} />
        <Route path="/practica" element={<Practica />} />
        <Route path="/recursos" element={<Recursos />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Toaster />
      <AppRoutes />
    </AuthProvider>
  );
}
