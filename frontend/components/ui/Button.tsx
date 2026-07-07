type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700",
    secondary:
      "border border-slate-300 text-slate-900 hover:bg-slate-50",
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        rounded-xl
        font-medium
        transition-all duration-300
        ${styles[variant]}
      `}
    >
      {children}
    </button>
  );
}