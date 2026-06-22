import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Menu, User, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-green-700 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left: Logo */}
                    <Link to="/" className="flex items-center space-x-2 font-bold text-xl">
                        <Sprout className="h-6 w-6 text-green-300" />
                        <span>Agri-Allied AI</span>
                    </Link>

                    {/* Center: Desktop Links */}
                    <div className="hidden md:flex space-x-6 font-medium">
                        <Link to="/" className="hover:text-green-200 transition">Chatbot</Link>
                        <Link to="/dashboard" className="hover:text-green-200 transition">Dashboard</Link>
                        <Link to="/about" className="hover:text-green-200 transition">About</Link>
                    </div>

                    {/* Right: Profile Icon / Mobile Toggle */}
                    <div className="flex items-center space-x-4">
                        <Link to="/login" className="hidden md:block hover:text-green-200 transition">
                            <User className="h-6 w-6" />
                        </Link>
                        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-1 rounded-md hover:bg-green-600 focus:outline-none">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-green-800 px-2 pt-2 pb-4 space-y-1 sm:px-3">
                    <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-green-600">Chatbot</Link>
                    <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-green-600">Dashboard</Link>
                    <Link to="/about" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-green-600">About</Link>
                    <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md hover:bg-green-600 flex items-center gap-2">
                        <User className="h-5 w-5" /> Profile / Login
                    </Link>
                </div>
            )}
        </nav>
    );
}