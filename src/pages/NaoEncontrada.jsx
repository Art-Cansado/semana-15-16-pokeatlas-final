import { Link } from 'react-router-dom'
export default function NaoEncontrada() {
  return <div className="py-12 text-center"><p className="font-mono text-rose-600 dark:text-rose-400">404</p><h1 className="mt-4 font-display text-4xl font-semibold">Esse caminho não foi encontrado.</h1><Link to="/" className="mt-6 inline-block text-rose-600 underline dark:text-rose-400">Voltar ao início</Link></div>
}
