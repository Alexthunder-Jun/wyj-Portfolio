interface IntroSectionProps {
  items: string[];
}

function renderBoldText(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-gray-900">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function IntroSection({ items }: IntroSectionProps) {
  return (
    <ul className="space-y-3 text-[15px] text-gray-600 leading-relaxed">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
          <span>{renderBoldText(item)}</span>
        </li>
      ))}
    </ul>
  );
}
