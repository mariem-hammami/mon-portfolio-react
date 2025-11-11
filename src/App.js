import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './components/ProjectDetail';
import { useAuth } from './context/AuthContext';
import { projects as initialProjects } from './data';


//  Création du composant Contact à part
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('Message envoyé (simulation) — Merci ' + (form.name || 'ami'));
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <main className="page container">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} className="card">
        <label>Nom<input name="name" value={form.name} onChange={handleChange} /></label>
        <label>Email<input name="email" value={form.email} onChange={handleChange} /></label>
        <label>Message<textarea name="message" value={form.message} onChange={handleChange} /></label>
        <button className="btn">Envoyer</button>
      </form>
    </main>
  );
}

//  Le composant principal de l’application
export default function App() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [projects] = useState(initialProjects);
  const skills = ['React', 'JavaScript', 'SQL', 'dplyr', 'Business Intelligence'];

  function handleLogout() {
    auth.setIsLoggedIn(false);
    navigate('/login');
  }

  useEffect(() => {
    if (window.location.pathname === '/') navigate('/login', { replace: true });
  }, [navigate]);

  return (
    <div className="app-root">
      <Navbar isLoggedIn={auth.isLoggedIn} onLogout={handleLogout} />
      <Routes>
        <Route path="/login" element={<Login setIsLoggedIn={auth.setIsLoggedIn} />} />
        <Route path="/home" element={<Home skills={skills} />} />
        <Route path="/projects" element={<Projects projects={projects} />} />
        <Route path="/project/:id" element={<ProjectDetail projects={projects} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<main className="page container"><h2>Page non trouvée</h2></main>} />
      </Routes>
      <Footer />
    </div>
  );
}
