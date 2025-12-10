import { Button } from "@/components/core/Button";
import { SelectInput } from "@/components/core/SelectInput";
import {
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

export const Pagination = ({
  currentPage,
  currentPageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: {
  currentPage: number;
  currentPageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}) => {
  return (
    <div className="flex justify-between items-center h-18">
      <div className="flex items-center gap-2">
        <SelectInput
          options={["10", "25", "50"]}
          value={currentPageSize}
          onChange={(value: string) => onPageSizeChange(parseInt(value))}
        />
        <span className="text-sm text-[#546661]">Rows per page</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-[#546661]">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-8.5"
        >
          <ChevronsLeft color="#1A6444" className="h-4.5 w-4.5" />
        </Button>
        <Button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-8.5"
        >
          <ChevronLeft color="#1A6444" className="h-4.5 w-4.5" />
        </Button>
        <Button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="w-8.5"
        >
          <ChevronRight color="#1A6444" className="h-4.5 w-4.5" />
        </Button>
        <Button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="w-8.5"
        >
          <ChevronsRight color="#1A6444" className="h-4.5 w-4.5" />
        </Button>
      </div>
    </div>
  );
};
