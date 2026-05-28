"use client";
import { ClaimsTableRow } from "./ClaimsTableRow";
import { Pagination } from "./Pagination";
import { useState, useMemo, useRef } from "react";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { Filter } from "./Filter";
import { useGetClaimsData } from "./hooks";
import { LoadingSpinner } from "@/components/core/LoadingSpinner";

type SortColumn =
  | "patient"
  | "status"
  | "serviceDate"
  | "lastUpdatedDate"
  | null;
type SortDirection = "asc" | "desc";

const sortableColumns: Record<string, SortColumn> = {
  Patient: "patient",
  Status: "status",
  "Service Date": "serviceDate",
  "Last Updated": "lastUpdatedDate",
};

export const ClaimsTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageSize, setCurrentPageSize] = useState(10);
  const [sortColumn, setSortColumn] = useState<SortColumn>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [nameFilter, setNameFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const { claimsData, isLoading } = useGetClaimsData();

  const nameFilterDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const handleNameFilterChange = (value: string) => {
    if (nameFilterDebounceRef.current) {
      clearTimeout(nameFilterDebounceRef.current);
    }
    nameFilterDebounceRef.current = setTimeout(() => {
      setNameFilter(value);
      setCurrentPage(1);
    }, 500);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const columns = [
    "Patient",
    "Service Date",
    "Insurance Carrier",
    "Amount",
    "Status",
    "Last Updated",
    "User",
    "Date Sent",
    "Date Sent Orig",
    "PMS Sync Status",
    "Provider",
  ];

  const filteredAndSortedData = useMemo(() => {
    const filteredData = claimsData.filter((record) => {
      const fullName =
        `${record.patient.firstName} ${record.patient.lastName}`.toLowerCase();

      const matchesName =
        nameFilter === "" || fullName.includes(nameFilter.toLowerCase());
      const matchesStatus =
        statusFilter === "" || record.status === statusFilter;
      return matchesName && matchesStatus;
    });

    if (!sortColumn) return filteredData;

    const sortedData = [...filteredData].sort((record1, record2) => {
      let comparison = 0;

      switch (sortColumn) {
        case "patient":
          const patient1 =
            `${record1.patient.firstName} ${record1.patient.lastName}`.toLowerCase();
          const patient2 =
            `${record2.patient.firstName} ${record2.patient.lastName}`.toLowerCase();
          comparison = patient1.localeCompare(patient2);
          break;
        case "status":
          comparison = record1.status.localeCompare(record2.status);
          break;
        case "serviceDate":
          comparison =
            record1.serviceDate.getTime() - record2.serviceDate.getTime();
          break;
        case "lastUpdatedDate":
          comparison =
            record1.lastUpdatedDate.getTime() -
            record2.lastUpdatedDate.getTime();
          break;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sortedData;
  }, [claimsData, sortColumn, sortDirection, nameFilter, statusFilter]);

  const totalPages = Math.ceil(filteredAndSortedData.length / currentPageSize);

  const displayedData = filteredAndSortedData.slice(
    (currentPage - 1) * currentPageSize,
    currentPage * currentPageSize,
  );

  const onPageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleSort = (columnName: string) => {
    const selectedColumn = sortableColumns[columnName];
    if (!selectedColumn) return;

    if (sortColumn === selectedColumn) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(selectedColumn);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  const getSortIcon = (columnName: string) => {
    const column = sortableColumns[columnName];
    if (!column) return null;

    if (sortColumn !== column) {
      return <ArrowUpDown className="w-4 h-4 opacity-40" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="w-4 h-4" />
    ) : (
      <ArrowDown className="w-4 h-4" />
    );
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <Filter
        statusFilter={statusFilter}
        onNameFilterChange={handleNameFilterChange}
        onStatusFilterChange={handleStatusFilterChange}
      />
      <table className="w-full text-[#112A24]">
        <thead>
          <tr className="text-left text-sm text-[#546661] font-normal h-18 text-sm">
            {columns.map((columnName, index) => {
              const isSortable = columnName in sortableColumns;
              return (
                <th
                  className={`p-2 ${
                    isSortable
                      ? "cursor-pointer select-none hover:text-[#112A24]"
                      : ""
                  }`}
                  key={"table-header-" + index}
                  onClick={() => isSortable && handleSort(columnName)}
                >
                  <div className="flex items-center gap-1">
                    {columnName}
                    {getSortIcon(columnName)}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {displayedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center text-sm text-[#546661] font-normal h-18 text-sm"
              >
                No data found. Please try again with different filters.
              </td>
            </tr>
          ) : (
            displayedData.map((rowData, index) => (
              <ClaimsTableRow key={"table-row-" + index} rowData={rowData} />
            ))
          )}
        </tbody>
      </table>
      <Pagination
        currentPage={currentPage}
        currentPageSize={currentPageSize}
        totalPages={totalPages}
        onPageChange={onPageChange}
        onPageSizeChange={setCurrentPageSize}
      />
    </div>
  );
};
