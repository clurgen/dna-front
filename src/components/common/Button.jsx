export default function Button({ href = "#", children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-[var(--radius-sm)]
                  bg-[var(--brand)] text-white px-4 py-2 text-sm font-medium
                  hover:bg-[var(--brand-700)] focus:outline-none focus:ring-4 ring-[var(--focus)]"
    >
      {children}
    </a>
  );
}
