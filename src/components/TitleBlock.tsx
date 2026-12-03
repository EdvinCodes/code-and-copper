export function TitleBlock({
  code,
  meta,
  kicker,
  title,
  text,
  progress,
}: {
  code: string
  meta?: string
  kicker?: string
  title: string
  text?: string
  progress?: number
}) {
  return (
    <header className="plate p-4">
      <div className="mono flex items-center justify-between gap-3 text-xs text-muted">
        <span>{code}</span>
        {meta ? <span>{meta}</span> : null}
      </div>
      {kicker ? <p className="cota mt-3">{kicker}</p> : null}
      <h1 className="mt-2 text-3xl font-bold">{title}</h1>
      {text ? <p className="mt-2 max-w-2xl text-muted">{text}</p> : null}
      {progress !== undefined ? (
        <div className="mt-3 h-1 bg-surface-2">
          <div
            className="h-full bg-copper-deep"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      ) : null}
    </header>
  )
}
