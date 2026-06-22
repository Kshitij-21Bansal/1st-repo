import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/home';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Login from './pages/Login';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 selection:bg-green-200">
        {/* Persistent Navigation */}
        <Navbar />

        {/* Dynamic Route Content Layout */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        {/* Persistent Footer with Required Advisory Disclaimer */}
        <Footer />
      </div>
    </Router>
  );
}