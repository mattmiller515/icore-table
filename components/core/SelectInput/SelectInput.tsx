import { ChevronsUpDown } from "lucide-react";

export const SelectInput = ({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string | number;
  onChange: (value: string) => void;
}) => {
  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none h-8.5 border border-[#17533B]/8 rounded-md pl-3 pr-6 py-1 text-sm cursor-pointer"
      >
        {options.map((option) => (
          <option key={"select-option-" + option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronsUpDown
        color="#1A6444"
        className="h-[16px] w-[16px] absolute right-2 pointer-events-none cursor-pointer"
      />
    </div>
  );
};
