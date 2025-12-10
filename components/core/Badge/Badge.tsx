export const Badge = ({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant: "primary" | "secondary" | "success" | "disabled";
}) => {
  const colorMap = {
    primary: "bg-[#EBF9FE] text-[#23A9EB]",
    secondary: "bg-[#FCF8CA] text-[#E98E34]",
    success: "bg-[#E0FEEF] text-[#196443]",
    disabled: "bg-[#EAEAEA] text-[#838580]",
  };

  return (
    <div
      className={`${colorMap[variant]} text-xs font-bold px-2 py-1 rounded-sm text-center whitespace-nowrap`}
    >
      {children}
    </div>
  );
};
