type ClaimStatus = "REJECTED" | "PENDING" | "CALL" | "RESUBMITTED";

type InsuranceCarrierType = "primary" | "secondary";

type Claim = {
  patient: {
    id: string;
    firstName: string;
    lastName: string;
  };
  serviceDate: Date;
  insuranceCarrier: {
    name: string;
    type: InsuranceCarrierType;
  };
  totalAmountCents: number;
  status: ClaimStatus;
  lastUpdatedDate: Date;
  user: {
    firstName: string;
    lastName: string;
  };
  sentToInsuranceDate: Date;
  sentToInsuranceOriginalDate: Date;
  PMSSync: {
    synced: boolean;
    syncedDate: Date;
  };
  provider: {
    id: string;
    firstName: string;
    lastName: string;
  };
};
