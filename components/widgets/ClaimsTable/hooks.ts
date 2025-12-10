import { generateClaimsDataAsync } from "@/utlils/dataGenerator";
import { useEffect, useState } from "react";

export const useGetClaimsData = () => {
  const [claimsData, setClaimsData] = useState<Claim[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    generateClaimsDataAsync(250).then((data) => {
      setClaimsData(data);
      setIsLoading(false);
    });
  }, []);

  return { claimsData, isLoading };
};
