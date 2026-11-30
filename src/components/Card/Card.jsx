export default function Card({ children, className = '' }) {
  return <section className={`rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none ${className}`}>{children}</section>
}
