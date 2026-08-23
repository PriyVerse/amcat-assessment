export default function AssessmentShell({ header, children, footer }) {
  return (
    <div className="relative flex h-full min-h-screen flex-col bg-page">
      {header}
      <div className="flex min-h-0 flex-1">{children}</div>
      {footer}
    </div>
  )
}
