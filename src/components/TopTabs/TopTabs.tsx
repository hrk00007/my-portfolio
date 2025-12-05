import React from "react";
import styles from "./TopTabs.module.css";
import { NavLink } from "react-router-dom";

const tabs = ["About", "Resume", "Projects", "Certifications", "Extra", "Contact"];

export default function TopTabs() {
  return (
    <nav className={styles.tabs} aria-label="main tabs">
      <ul className={styles.list}>
        {tabs.map((t) => (
          <li key={t}>
            <NavLink
              to={t === "About" ? "/" : `/${t.toLowerCase()}`}
              className={({ isActive }) => (isActive ? `${styles.tab} ${styles.active}` : styles.tab)}
            >
              {t}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
