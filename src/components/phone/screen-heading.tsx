interface ScreenHeadingProps {
  title: string;
  description?: string;
}

export function ScreenHeading({ title, description }: ScreenHeadingProps) {
  return (
    <header className="mb-[6cqw]">
      <h2 className="font-serif text-phone-title leading-none tracking-[-0.035em]" tabIndex={-1} data-screen-heading>
        {title}
      </h2>
      {description && <p className="mt-[5cqw] text-phone-body leading-relaxed text-muted">{description}</p>}
    </header>
  );
}
