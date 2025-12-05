import React from "react";
import styles from "./InterestCard.module.css";

export default function InterestCard({
  title,
  children,
  icon,
}: {
  title: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <article className={styles.card} tabIndex={0}>
      <div className={styles.iconWrap}>{icon}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.desc}>{children}</div>
      </div>
    </article>
  );
}
