import { Avatar } from "@/components/core/Avatar";
import { Badge } from "@/components/core/Badge";
import { formatCentsToDollarString } from "@/utlils/currencyFormatters";
import {
  formatDate,
  formatDateTime,
  formatTimeAgo,
} from "@/utlils/dateFormatters";
import { CircleCheck, Info } from "lucide-react";

export const ClaimsTableRow = ({ rowData }: { rowData: Claim }) => {
  return (
    <tr className="h-18 border-b border-[#17533B]/4 text-xs">
      <td className="p-2">
        <div className="flex flex-col gap-1">
          {rowData.patient.firstName} {rowData.patient.lastName}
          <span className="text-xs text-[#B3B3B3]">
            ID: {rowData.patient.id}
          </span>
        </div>
      </td>
      <td className="p-2">{formatDate(rowData.serviceDate)}</td>
      <td className="p-2">
        <div className="flex flex-col gap-1">
          {rowData.insuranceCarrier.name}
          {rowData.insuranceCarrier.type === "primary" ? (
            <Badge variant="primary">Primary</Badge>
          ) : (
            <Badge variant="secondary">Secondary</Badge>
          )}
        </div>
      </td>
      <td className="p-2">
        {formatCentsToDollarString(rowData.totalAmountCents)}
      </td>
      <td className="p-2">NCOF - {rowData.status}</td>
      <td className="p-2">
        <div className="flex flex-col gap-1">
          <span>{formatDate(rowData.lastUpdatedDate)}</span>
          <span className="text-[11px] text-[#74827F] font-semibold">
            {formatDateTime(rowData.lastUpdatedDate)}
          </span>
        </div>
      </td>
      <td className="p-2">
        <Avatar>
          {rowData.user.firstName[0]}
          {rowData.user.lastName[0]}
        </Avatar>
      </td>
      <td className="p-2">{formatDate(rowData.sentToInsuranceDate)}</td>
      <td className="p-2">{formatDate(rowData.sentToInsuranceOriginalDate)}</td>
      <td className="p-2">
        <div className="flex flex-col gap-1">
          <Badge variant={rowData.PMSSync.synced ? "success" : "disabled"}>
            <div className="flex gap-2 items-center justify-center">
              {rowData.PMSSync.synced ? (
                <>
                  <CircleCheck className="w-[15px] h-[15px]" /> Synced
                </>
              ) : (
                <>
                  <Info className="w-[15px] h-[15px]" /> Not synced
                </>
              )}
            </div>
          </Badge>
          <span className="text-[10px] text-[#546661]">
            Status modified {formatTimeAgo(rowData.sentToInsuranceDate)}
          </span>
        </div>
      </td>
      <td className="p-2">
        <div className="flex flex-col gap-1">
          Dr. {rowData.provider.firstName} {rowData.provider.lastName}
          <span className="text-xs text-[#B3B3B3]">
            ID: {rowData.provider.id}
          </span>
        </div>
      </td>
    </tr>
  );
};
