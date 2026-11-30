import Card from '../Card/Card'
import Button from '../Button/Button'
import PokemonCard from '../PokemonCard/PokemonCard'

export default function ResultadoPokemon({ busca, children }) {
  if (busca.status === 'success') return <PokemonCard key={busca.dados.id} pokemon={busca.dados}>{children}</PokemonCard>
  return <div aria-live="polite" aria-busy={busca.status === 'loading'}><Card>{busca.status === 'loading' ? <div role="status" className="flex min-h-64 items-center justify-center gap-3 text-sm text-zinc-500 dark:text-zinc-400"><span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-rose-500 motion-reduce:animate-none" />Buscando Pokémon...</div> : busca.status === 'idle' ? <div className="py-12 text-center"><h2 className="font-display text-2xl font-semibold">Sua próxima descoberta começa aqui.</h2><p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">Pesquise pelo nome ou número de um Pokémon.</p></div> : <div role={busca.status === 'error' ? 'alert' : 'status'} className="py-8"><h2 className="font-display text-2xl font-semibold">{busca.status === 'not-found' ? 'Pokémon não encontrado' : 'Não foi possível conectar'}</h2><p className="my-4 text-sm text-zinc-500 dark:text-zinc-400">{busca.mensagem}</p><Button variant="secondary" onClick={busca.limpar}>Limpar busca</Button></div>}</Card></div>
}
