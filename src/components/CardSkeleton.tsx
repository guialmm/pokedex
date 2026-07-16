export default function CardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col items-center rounded-2xl bg-white/5 p-4 pt-10">
      <div className="h-28 w-28 rounded-full bg-white/10" />
      <div className="mt-4 h-4 w-20 rounded bg-white/10" />
      <div className="mt-3 h-5 w-24 rounded-full bg-white/10" />
    </div>
  )
}
