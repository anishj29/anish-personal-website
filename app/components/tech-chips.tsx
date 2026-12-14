export default function TechChips({
  items,
  label = "Tech stack",
}: {
  items: string[];
  label?: string;
}) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((tech) => (
        <li key={tech} className="chip">
          {tech}
        </li>
      ))}
    </ul>
  );
}
