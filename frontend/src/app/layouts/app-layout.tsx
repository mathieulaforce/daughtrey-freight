import { Outlet } from "react-router";
import styles from "./app-layout.module.css";
import { MainMenu } from "./main-menu";

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.sidebar}>
        <span className={styles.brand}>Daughtrey Freight</span>
        <MainMenu />
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
