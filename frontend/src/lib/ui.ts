export const ui = {
  surfaceCard:
    "rounded-[14px] border border-border bg-card shadow-[0_1px_2px_rgba(16,24,20,0.03),0_6px_16px_rgba(16,24,20,0.02)]",
  fieldInput:
    "h-11 w-full rounded-[10px] border border-border bg-[#fbfcfb] px-3.5 text-[15px] text-foreground outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-[#8a9490] hover:border-[#c9d5cf] focus:border-[#8fb5a6] focus:bg-white focus:ring-4 focus:ring-primary/10",
  fieldTextarea:
    "w-full resize-none rounded-[10px] border border-transparent bg-transparent px-1 py-2 text-[15px] leading-[1.6] text-foreground outline-none placeholder:text-[#87928d]",
  btnPrimary:
    "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent bg-primary px-[18px] text-[15px] font-semibold text-primary-foreground transition-[background-color,box-shadow,transform] duration-150 hover:bg-primary-hover active:translate-y-px focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
  btnSecondary:
    "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-border bg-white px-[18px] text-[15px] font-medium text-foreground transition-[background-color,border-color,color] duration-150 hover:border-[#cfd8d4] hover:bg-[#f7f9f8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
  iconBtn:
    "inline-flex size-11 items-center justify-center rounded-[10px] border border-border bg-white text-[#5f6b66] transition-[background-color,color,border-color] duration-150 hover:border-[#cfd8d4] hover:bg-[#f7f9f8] hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
  chipBase:
    "inline-flex min-h-[38px] cursor-pointer select-none items-center justify-center rounded-[10px] border px-3.5 py-2 text-[15px] leading-tight transition-[background-color,border-color,color,box-shadow] duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
  chipInactive:
    "border-border bg-white text-[#2d3834] hover:border-[#cfd8d4] hover:bg-[#f7f9f8] focus:border-border focus:bg-white focus:text-[#2d3834] active:bg-[#f7f9f8]",
  chipActive:
    "border-primary bg-primary text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:border-primary-hover hover:bg-primary-hover focus:border-primary focus:bg-primary focus:text-white active:bg-primary-hover",
  navLinkBase:
    "inline-flex h-10 items-center rounded-[10px] px-3.5 text-[15px] font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
  navLinkInactive: "text-[#5f6c67] hover:bg-[#f3f6f4] hover:text-foreground",
  navLinkActive: "bg-[#edf3f1] text-foreground",
  sectionKicker: "text-[15px] font-semibold text-primary",
  softScrollbar:
    "[scrollbar-width:thin] [scrollbar-color:#d7dfdb_transparent] [&::-webkit-scrollbar]:w-2.5 [&::-webkit-scrollbar-track]:my-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-[#fbfcfb] [&::-webkit-scrollbar-thumb]:bg-[#d7dfdb] hover:[&::-webkit-scrollbar-thumb]:bg-[#bfcac5]",
} as const;
