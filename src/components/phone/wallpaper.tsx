export function Wallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-phone" aria-hidden="true">
      <div className="wallpaper-stars absolute inset-0" />
      <div className="absolute top-[26%] left-1/2 aspect-square w-[126%] -translate-x-1/2 rounded-full border border-coral/15" />
      <div className="absolute top-[32.5%] left-1/2 aspect-square w-[103%] -translate-x-1/2 rounded-full border border-coral/25" />
      <div className="absolute top-[39%] left-1/2 aspect-square w-[72%] -translate-x-1/2 rounded-full bg-coral" />
      <div className="absolute top-[61%] -left-[15%] h-[32%] w-[143%] -rotate-[20deg] rounded-[50%_30%_0_0] bg-[#4c2066]" />
      <div className="absolute top-[73%] -left-[22%] h-[24%] w-[160%] -rotate-[17deg] rounded-[50%_45%_0_0] bg-[#702b82]" />
      <div className="absolute top-[86%] -left-[22%] h-[30%] w-[145%] rotate-[15deg] rounded-t-[50%] bg-[#190e2b]" />
    </div>
  );
}
