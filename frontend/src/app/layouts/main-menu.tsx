import { NavLink } from "react-router";
import { paths } from "@/shared/constants/paths";
import styles from "./main-menu.module.css";

const menuItems = [
  { label: "Dashboard", to: paths.dashboard },
  { label: "Stage coaches", to: paths.stageCoaches },
  { label: "Routes", to: paths.routes },
  { label: "Stops", to: paths.stops },
];

export function MainMenu() {
  return (
    <nav aria-label="Primary">
      <ul className={styles.list}>
        {menuItems.map(({ label, to }) => (
          <li key={to}>
            <NavLink to={to} className={styles.link}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
