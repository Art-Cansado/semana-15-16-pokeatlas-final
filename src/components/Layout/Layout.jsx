import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
export default function Layout() {
  return <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100"><Header /><main id="conteudo" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 md:py-16"><Outlet /></main><Footer /></div>
}
