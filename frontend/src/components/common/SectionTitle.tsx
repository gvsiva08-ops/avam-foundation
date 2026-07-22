interface SectionTitleProps {
  badge: string;
  title: string;
  description: string;
}

function SectionTitle({
  badge,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">

      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        {badge}
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="mt-4 text-lg text-gray-600">
        {description}
      </p>

    </div>
  );
}

export default SectionTitle;