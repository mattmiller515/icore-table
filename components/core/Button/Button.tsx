export const Button = ({
  children,
  onClick,
  disabled,
  className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <button
      className={`p-2 h-8.5 rounded-xl border border-[#17533B]/8  flex items-center justify-center ${className} ${
        disabled
          ? "opacity-50 cursor-default [&_*]:cursor-default"
          : "cursor-pointer [&_*]:cursor-pointer"
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
