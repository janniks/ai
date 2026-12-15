import Link from 'next/link';

export interface NextCard {
  title: string;
  description: string;
  href: string;
}

function ArrowRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhereToNext({
  cards,
  heading = 'Where to next',
}: {
  cards: NextCard[];
  heading?: string;
}) {
  return (
    <section className="not-prose">
      <h2 className="mb-4 text-sm font-medium text-fd-foreground/65">
        {heading}
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col justify-between rounded-xl bg-fd-foreground/[0.04] p-4 transition-colors duration-150 hover:bg-fd-foreground/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-accent)] dark:bg-fd-foreground/[0.06] dark:hover:bg-fd-foreground/[0.1] motion-reduce:transition-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-fd-foreground">
                  {card.title}
                </span>
                <ArrowRightIcon className="h-3.5 w-3.5 text-fd-foreground/45 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-fd-foreground motion-reduce:transition-none" />
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-fd-foreground/65">
                {card.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
