export default function Options({
  options = [],
  selectedIndex = null,
  selectedValue = null,
  heading = 'Options',
  headingCaps = false,
  align = 'left',
  embedded = false,
  onSelectOption,
}) {
  return (
    <aside
      className={`flex min-h-0 flex-1 flex-col overflow-y-auto ${
        embedded ? 'h-auto border-0 bg-transparent p-0' : 'h-full bg-white px-8 py-7'
      }`}
    >
      <h2
        className={`mb-5 font-bold ${
          headingCaps
            ? 'text-xs tracking-[0.16em] text-instruction'
            : 'text-base text-instruction'
        }`}
      >
        {headingCaps ? heading.toUpperCase() : heading}
      </h2>
      <div className="flex flex-col gap-4">
        {options.map((label, index) => {
          const isSelected =
            selectedIndex === index ||
            selectedValue === label ||
            String(selectedValue) === String(index)

          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelectOption && onSelectOption(label, index)}
              className={`w-full rounded-xl border px-6 py-4.5 text-[15px] leading-relaxed text-ink shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all cursor-pointer ${
                isSelected
                  ? 'border-transparent font-semibold shadow-md'
                  : 'border-[#d0d5dc] bg-white hover:bg-[#f8fafc] hover:border-gray-400'
              } ${align === 'center' ? 'text-center' : 'text-left'}`}
              style={isSelected ? { background: '#cfe8f6', borderColor: '#93c5fd' } : undefined}
            >
              {label}
            </button>
          )
        })}
      </div>
    </aside>
  )
}
