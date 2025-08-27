import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>TodoApp</h2>
      <ul className={styles.navLinks}>
        <li>
          <NavLink
            to="/"
            end   // 👈 ensures exact "/" is matched, so Todos is active properly
            className={({ isActive }) =>
              isActive ? `${styles.navButton} ${styles.active}` : styles.navButton
            }
          >
            Todos
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? `${styles.navButton} ${styles.active}` : styles.navButton
            }
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
