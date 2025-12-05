import React from "react";
import styles from "./RecommendationCard.module.css";

export interface RecommendationCardProps {
  name: string;
  text: string;
  avatar: string;
}

export default function RecommendationCard({ name, text, avatar }: RecommendationCardProps) {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.avatarBubble}>
        <img src={avatar} alt={name} className={styles.avatarImg} />
      </div>

      <div className={styles.card}>
        <h4 className={styles.name}>{name}</h4>
        <p className={styles.text}>{text}</p>
      </div>
    </div>
  );
}
