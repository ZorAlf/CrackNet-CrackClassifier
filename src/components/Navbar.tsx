import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layers, Menu, X } from 'lucide-react';

const colors = {
  primary: '#1E40AF',
  onSurface: '#0b1c30',
  onSurfaceVariant: '#444653',
  border: '#E2E8F0',
};

interface NavItem {
  label: string;
  to?: string;
  href?: string;
  isRoute: boolean;
}

const navItems: NavItem[] = [
  { label: 'Beranda', to: '/', isRoute: true },
  { label: 'Klasifikasi', to: '/classification', isRoute: true },
  { label: 'Riwayat', to: '/history', isRoute: true },
  { label: 'Tentang Penelitian', to: '/about', isRoute: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (item: NavItem): boolean => {
    if (!item.isRoute || !item.to) return false;
    return location.pathname === item.to;
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        boxShadow: isScrolled ? '0 1px 3px rgba(11, 28, 48, 0.05)' : 'none',
      }}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <span
                className="font-semibold text-lg"
                style={{ color: colors.onSurface }}
              >
                CrackNet
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.to!}
                  className={
                    isActive(item)
                      ? 'px-4 py-2 text-sm font-semibold rounded-lg transition-all'
                      : 'px-4 py-2 text-sm font-medium rounded-lg transition-all'
                  }
                  style={
                    isActive(item)
                      ? { backgroundColor: '#EFF6FF', color: colors.primary }
                      : { color: colors.onSurfaceVariant }
                  }
                  onMouseEnter={(e) => {
                    if (!isActive(item)) {
                      e.currentTarget.style.backgroundColor = '#F1F5F9';
                      e.currentTarget.style.color = colors.primary;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(item)) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = colors.onSurfaceVariant;
                    }
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium rounded-lg transition-all"
                  style={{ color: colors.onSurfaceVariant }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#F1F5F9';
                    e.currentTarget.style.color = colors.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = colors.onSurfaceVariant;
                  }}
                >
                  {item.label}
                </a>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ backgroundColor: '#F1F5F9' }}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" style={{ color: colors.onSurface }} />
            ) : (
              <Menu className="w-6 h-6" style={{ color: colors.onSurface }} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div
            className="py-4 space-y-1 border-t"
            style={{ borderColor: colors.border }}
          >
            {navItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.to!}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg font-medium transition-colors"
                  style={
                    isActive(item)
                      ? { backgroundColor: '#EFF6FF', color: colors.primary }
                      : { color: colors.onSurfaceVariant }
                  }
                  onMouseEnter={(e) => {
                    if (!isActive(item)) {
                      e.currentTarget.style.backgroundColor = '#F1F5F9';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(item)) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg font-medium transition-colors"
                  style={{ color: colors.onSurfaceVariant }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#F1F5F9';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {item.label}
                </a>
              )
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
