export default function Loader({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24">
      <div className="pokeball-spinner" />
      {label && <p className="text-white/60">{label}</p>}
    </div>
  )
}
