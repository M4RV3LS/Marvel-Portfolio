interface Props {
  children: React.ReactNode;
  dark?: boolean;
}

export default function SectionLabel({ children, dark }: Props) {
  return (
    <span
      className={`mono-label mb-3 inline-block ${dark ? "text-accent" : "text-accent-dark"}`}
    >
      {children}
    </span>
  );
}
