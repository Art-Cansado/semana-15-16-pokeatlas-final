import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

function temaInicial() {
  try {
    const salvo = localStorage.getItem('pokeatlas-tema')
    if (salvo === 'light' || salvo === 'dark') return salvo
  } catch {}
  return 'dark'
}

export default function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
    document.documentElement.style.colorScheme = tema
    try { localStorage.setItem('pokeatlas-tema', tema) } catch {}
  }, [tema])
  function alternarTema() { setTema((atual) => atual === 'dark' ? 'light' : 'dark') }
  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>
}
