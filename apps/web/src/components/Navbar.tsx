import Link from "next/link";

import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.links}>
        <li>
          <Link className={styles.link} href="/register">
            Register
          </Link>
        </li>
        <li>
          <Link className={styles.link} href="/login">
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}
