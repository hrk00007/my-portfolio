import React from "react";
import styles from "./SectionHeader.module.css";

export default function SectionHeader({ title }: { title: string }) {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.underline} />
    </div>
  );
}
