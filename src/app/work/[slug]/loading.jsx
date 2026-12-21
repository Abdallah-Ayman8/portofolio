export default function Loading() {
  return (
    <div className="shell pt-[34px] sm:pt-[52px]" aria-busy="true">
      <span className="sr-only">Loading… / جارٍ التحميل</span>
      <div className="h-4 w-32 rounded-sm bg-[#241d19]" />
      <div className="mt-6 h-9 w-[min(22rem,70%)] rounded-sm bg-[#241d19]" />
      <div className="mt-6 space-y-3">
        <div className="h-3 w-full rounded-sm bg-[#1b1512]" />
        <div className="h-3 w-[92%] rounded-sm bg-[#1b1512]" />
        <div className="h-3 w-[78%] rounded-sm bg-[#1b1512]" />
      </div>
    </div>
  );
}
