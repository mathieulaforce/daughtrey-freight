import type { ReactNode } from "react";
import styles from "./card.module.css";

type CardProps = {
  title: string;
  wide?: boolean;
  children: ReactNode;
};

export function Card({ title, wide = false, children }: CardProps) {
  return (
    <section className={styles.card} data-wide={wide}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}
