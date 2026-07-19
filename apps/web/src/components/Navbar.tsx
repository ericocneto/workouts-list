"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    setIsLogged(Boolean(localStorage.getItem("token")));
  }, []);

  return (
    <nav className={styles.navbar}>
      <ul className={styles.links}>
        {isLogged ? (
          <>
            <li>
              <Link className={styles.link} href="/">
                Create workout
              </Link>
            </li>
            <li>
              <Link className={styles.link} href="/workouts">
                List workouts
              </Link>
            </li>
          </>
        ) : (
          <>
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
          </>
        )}
      </ul>
    </nav>
  );
}
