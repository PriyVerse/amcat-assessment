export default function Timer({ value = '17 : 30', compact = false }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-[#e8eaed] border-[2.5px] border-[#4b5563] font-bold text-gray-900 tabular-nums shadow-xs ${
        compact ? 'px-4 py-1 text-sm' : 'px-6 py-1.5 text-[16px]'
      }`}
      style={{ letterSpacing: compact ? '0.02em' : '0.06em' }}
      aria-label={`Time remaining ${value}`}
    >
      {value}
    </div>
  )
}
