export const Avatar = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-[30px] h-[30px] rounded-full text-center flex items-center justify-center text-sm font-bold bg-[#E0FEEF] text-[#196443]">
      {children}
    </div>
  );
};
