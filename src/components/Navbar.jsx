import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Leaf, LogOut, Menu, PlusCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, logoutUser } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logoutUser();
    closeMenu();
    navigate('/login');
  };

  const dashboardPath =
    currentUser?.role === 'Donor' ? '/donor-dashboard' : '/dashboard';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">
            <Leaf size={20} />
          </span>
          <span className="brand-text">
            Food<span className="brand-highlight">Loop</span>
          </span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav
          className={`navbar-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/browse"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Browse Food
              </NavLink>
            </li>
            {currentUser?.role === 'Donor' && (
              <>
                <li>
                  <NavLink
                    to="/donor-dashboard"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    Dashboard
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/add-food"
                    className={({ isActive }) =>
                      `nav-link nav-link-add ${isActive ? 'active' : ''}`
                    }
                    onClick={closeMenu}
                  >
                    <PlusCircle size={15} aria-hidden="true" />
                    <span>Add Food</span>
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          <div className="nav-actions">
            {currentUser ? (
              <>
                <Link
                  to={dashboardPath}
                  className="nav-user-pill"
                  onClick={closeMenu}
                  title="Open dashboard"
                >
                  <LayoutDashboard size={15} aria-hidden="true" />
                  <span className="nav-user-name">{currentUser.name}</span>
                  <span className="nav-role-badge">{currentUser.role}</span>
                </Link>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleLogout}
                >
                  <LogOut size={15} aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>
                  Join FoodLoop
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;