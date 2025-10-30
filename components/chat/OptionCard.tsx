interface OptionCardProps {
  title?: string;
  price?: string;
  description?: string;
  content: string;
}

export default function OptionCard({ title, price, description, content }: OptionCardProps) {
  // If no structured data, just display content
  if (!title && !price && !description) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
        <p className="text-gray-800">{content}</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        {title && (
          <h3 className="font-semibold text-gray-900 text-base flex-1">{title}</h3>
        )}
        {price && (
          <span className="text-[#6dd5c8] font-semibold text-lg ml-2">{price}</span>
        )}
      </div>
      {description && (
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      )}
    </div>
  );
}