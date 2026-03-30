import styles from './Header.module.css';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className={styles.header}>
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <NavLink className={`navbar-brand ${styles.logo}`} to="/">
            🎓 University Portal
          </NavLink>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" 
            data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink 
                  className={({ isActive }) => 
                    `nav-link ${styles.navLink} ${isActive ? styles.active : ''}`
                  } 
                  to="/"
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  className={({ isActive }) => 
                    `nav-link ${styles.navLink} ${isActive ? styles.active : ''}`
                  } 
                  to="/students"
                >
                  Students
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  className={({ isActive }) => 
                    `nav-link ${styles.navLink} ${isActive ? styles.active : ''}`
                  } 
                  to="/courses"
                >
                  Courses
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  className={({ isActive }) => 
                    `nav-link ${styles.navLink} ${isActive ? styles.active : ''}`
                  } 
                  to="/grades"
                >
                  Grades
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  className={({ isActive }) => 
                    `nav-link ${styles.navLink} ${isActive ? styles.active : ''}`
                  } 
                  to="/contact"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;