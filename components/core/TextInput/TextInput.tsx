export const TextInput = ({
  value,
  onChange,
  placeholder,
  icon,
  className,
}: {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</div>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`pr-3 py-2 h-8.5 border border-[#17533B]/8 rounded-md text-sm ${className} ${
          icon ? "pl-9" : "pl-3"
        }`}
      />
    </div>
  );
};
