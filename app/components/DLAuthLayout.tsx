"use client";
import styles from "./DLAuthLayout.module.css";

export default function DLAuthLayout({
  title,
  children,
  bottomText,
}: {
  title: string;
  children: React.ReactNode;
  bottomText?: React.ReactNode;
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <h2>{title}</h2>

        {children}

        {bottomText && <p className={styles.bottom}>{bottomText}</p>}
      </div>
    </div>
  );
}