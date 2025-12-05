import React from "react";
import styles from "./MainCard.module.css";

export default function MainCard({ children }: { children: React.ReactNode }) {
  return <div className={styles.card}>{children}</div>;
}
