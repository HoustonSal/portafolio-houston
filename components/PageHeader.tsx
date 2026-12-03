export function PageHeader({
  index,
  kicker,
  title,
  lede,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  lede: string;
}) {
  return (
    <header className="page-header">
      <p className="ghost-index" aria-hidden="true">
        {index}
      </p>
      <p className="kicker">
        {index} / {kicker}
      </p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}
