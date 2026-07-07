type HeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function Heading({
  eyebrow,
  title,
  description,
}: HeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <p className="text-sm font-medium tracking-wider uppercase text-blue-600 mb-4">
          {eyebrow}
        </p>
      )}

      <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-lg text-slate-600 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
