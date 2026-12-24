import Motion from '@/components/Motion'

// Re-mounted on every route change, which replays the page transition
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      {children}
      <Motion />
    </div>
  )
}
