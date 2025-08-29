import Button from "../common/Button";

export default function Spotlight({ item, description, cta }) {
  return (
    <div
      className="grid md:grid-cols-[2fr,3fr] gap-4 items-stretch rounded-[var(--radius)]
                    border border-[var(--border)] bg-[var(--bg-elev)] p-4"
    >
      <div
        className="w-full max-md:aspect-[2/3] md:aspect-video rounded-[var(--radius)]
                      overflow-hidden border border-[var(--border)]"
      >
        {item?.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-[var(--card)]" />
        )}
      </div>
      <div className="flex flex-col justify-between p-1 sm:p-2">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">
            {item?.title}
          </h3>
          {description && (
            <p className="text-[var(--fg-dim)] mb-3 sm:mb-4 text-sm sm:text-base">
              {description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {cta ? (
            <Button href={cta.href}>{cta.label}</Button>
          ) : (
            <Button href={item?.href || "#"}>Voir</Button>
          )}
          {item?.tag && (
            <span
              className="text-xs px-2 py-1 rounded-[var(--radius-sm)]
                                    border border-[var(--border)] text-[var(--fg-dim)]"
            >
              {item.tag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
