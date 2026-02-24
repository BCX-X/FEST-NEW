import { Search, Menu } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/4653ff6cf8a4f8a9fbd27432e29687229ded73fd.png';
import type { Page } from '../App';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitorCount] = useState(12680);

  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About FEST', page: 'about' },
    { label: 'Departments', page: 'departments' },
    { label: 'Programmes', page: 'programmes' },
    { label: 'Announcements', page: 'announcements' },
    { label: 'Events', page: 'events' },
    { label: 'Feedback', page: 'feedback' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <img src={logo} alt="KLUST Logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm hover:text-[#1e3a8a] transition-colors ${
                  currentPage === item.page ? 'text-[#1e3a8a]' : 'text-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button className="text-gray-700 hover:text-[#1e3a8a]">
              <Search className="w-5 h-5" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Visitor Counter - Desktop */}
        <div className="hidden lg:block text-right pb-2">
          <span className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            Visitor Today: {visitorCount.toLocaleString()}
          </span>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                  currentPage === item.page ? 'text-[#1e3a8a] bg-gray-50' : 'text-gray-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 py-2">
              <span className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                Visitor Today: {visitorCount.toLocaleString()}
              </span>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
