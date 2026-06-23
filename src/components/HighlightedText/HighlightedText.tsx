import styles from "./HighlightedText.module.css";

type HighlightedTextProps = {
  text: string;
  searchTerm: string;
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function HighlightedText({ text, searchTerm }: HighlightedTextProps) {
  const trimmedSearchTerm = searchTerm.trim();

  if (!trimmedSearchTerm) {
    return <span className={styles.text}>{text}</span>;
  }

  const regex = new RegExp(`(${escapeRegExp(trimmedSearchTerm)})`, "gi");
  const parts = text.split(regex);

  return (
    <span className={styles.text}>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === trimmedSearchTerm.toLowerCase();

        if (isMatch) {
          return (
            <mark key={`${part}-${index}`} className={styles.highlight}>
              {part}
            </mark>
          );
        }

        return part;
      })}
    </span>
  );
}
