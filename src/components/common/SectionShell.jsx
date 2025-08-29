export default function SectionShell({ title, children }) {
  return (
    <section className="space-y-4">
      {title ? (
        <h2 className="text-lg md:text-xl font-semibold">{title}</h2>
      ) : null}
      {children}
    </section>
  );
}
