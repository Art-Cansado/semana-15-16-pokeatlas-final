import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'
export default function useTema() {
  const contexto = useContext(ThemeContext)
  if (!contexto) throw new Error('useTema deve ser usado dentro de ThemeProvider.')
  return contexto
}
