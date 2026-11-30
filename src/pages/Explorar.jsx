import { Link } from 'react-router-dom'
import { useState } from 'react'
import Button from '../components/Button/Button'
import ResultadoPokemon from '../components/ResultadoPokemon/ResultadoPokemon'
import usePokemon from '../hooks/usePokemon'

export default function Explorar() {
  const [termo, setTermo] = useState('')
  const [erro, setErro] = useState('')
  const busca = usePokemon()
  function enviar(event) { event.preventDefault(); if (!termo.trim()) { setErro('Digite um nome ou número.'); return } setErro(''); busca.buscar(termo.trim().toLowerCase()) }
  function limpar() { setTermo(''); setErro(''); busca.limpar() }
  return <><p className="text-xs tracking-widest text-rose-600 dark:text-rose-400">EXPLORADOR POKÉMON</p><h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Qual será sua próxima descoberta?</h1><p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Use o nome oficial em inglês ou o número. Experimente pikachu, eevee ou 1.</p><form noValidate onSubmit={enviar} className="mb-8 mt-8 max-w-3xl"><label htmlFor="busca-pokemon" className="mb-2 block text-sm font-medium">Nome ou número</label><div className="flex flex-col gap-3 sm:flex-row"><input id="busca-pokemon" value={termo} onChange={(event) => { setTermo(event.target.value); setErro('') }} placeholder="Ex.: bulbasaur" autoComplete="off" aria-invalid={Boolean(erro)} aria-describedby={erro ? 'erro-busca' : undefined} className={`min-w-0 flex-1 rounded-lg border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 dark:bg-zinc-900 ${erro ? 'border-red-500' : 'border-zinc-300 dark:border-zinc-700'}`} /><Button type="submit">Buscar Pokémon</Button><Button variant="secondary" onClick={limpar}>Limpar</Button></div>{erro && <p id="erro-busca" className="mt-2 text-xs text-red-600 dark:text-red-300">{erro}</p>}</form><ResultadoPokemon busca={{...busca,limpar}}>{busca.dados && <Link to={`/pokemon/${busca.dados.id}`} className="inline-block text-sm font-semibold text-rose-600 underline dark:text-rose-400">Ver detalhes ↗</Link>}</ResultadoPokemon></>
}
