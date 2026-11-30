const variantes = {
  primary: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-400',
  secondary: 'border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100 focus-visible:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800',
}
export default function Button({ children, variant = 'primary', type = 'button', className = '', ...props }) {
  return <button {...props} type={type} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-zinc-950 ${variantes[variant] ?? variantes.primary} ${className}`}>{children}</button>
}
