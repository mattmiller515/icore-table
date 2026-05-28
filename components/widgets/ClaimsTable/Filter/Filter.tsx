import { SelectInput } from "@/components/core/SelectInput";
import { TextInput } from "@/components/core/TextInput";
import { Search } from "lucide-react";

const statusOptions: ClaimStatus[] = [
  "REJECTED",
  "PENDING",
  "CALL",
  "RESUBMITTED",
];

export const Filter = ({
  nameFilter,
  statusFilter,
  onNameFilterChange,
  onStatusFilterChange,
}: {
  nameFilter: string;
  statusFilter: string;
  onNameFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
}) => {
  return (
    <div className="flex items-center gap-4 py-4">
      <TextInput
        value={nameFilter}
        onChange={(value: string) => onNameFilterChange(value)}
        placeholder="Search by name..."
        icon={<Search className="w-4 h-4 text-gray-400" />}
      />
      <SelectInput
        options={statusOptions}
        value={statusFilter}
        onChange={(value: string) => onStatusFilterChange(value)}
        placeholder="Select status..."
      />
    </div>
  );
};
