export default function TopicSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4 py-10">
      <div className="skeleton-bar h-4 w-24" />
      <div className="skeleton-bar h-12 w-full" />
      <div className="skeleton-bar h-9 w-64" />
      <div className="flex flex-col gap-3 mt-4">
        <div className="skeleton-bar h-4 w-full" />
        <div className="skeleton-bar h-4 w-full" />
        <div className="skeleton-bar h-4 w-5/6" />
        <div className="skeleton-bar h-4 w-full" />
        <div className="skeleton-bar h-4 w-3/4" />
      </div>
      <div className="flex gap-2 mt-4">
        <div className="skeleton-bar h-8 w-28 rounded-full" />
        <div className="skeleton-bar h-8 w-32 rounded-full" />
        <div className="skeleton-bar h-8 w-24 rounded-full" />
      </div>
    </div>
  )
}
