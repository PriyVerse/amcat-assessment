export default function QuestionArea({ instruction, children, boxed = false }) {
  return (
    <section className="h-full min-h-0 flex-1 overflow-y-auto bg-page px-8 py-7">
      {instruction ? (
        <p className="mb-5 text-[15px] font-bold leading-relaxed text-instruction">{instruction}</p>
      ) : null}
      {boxed ? (
        <div className="rounded-lg bg-[#eceef1] px-6 py-5 text-[15px] leading-7 text-ink">{children}</div>
      ) : (
        <div className="text-[15px] leading-7 text-ink">{children}</div>
      )}
    </section>
  )
}
