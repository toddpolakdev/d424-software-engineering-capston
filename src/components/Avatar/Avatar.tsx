import styles from "./Avatar.module.css";

type AvatarProps = {
  name: string;
  color?: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Avatar({ name, color = "#2454c6" }: AvatarProps) {
  return (
    <div
      className={styles.avatar}
      style={{ background: color }}
      aria-label={`${name} avatar`}
    >
      {getInitials(name)}
    </div>
  );
}
