import { Link } from 'react-router-dom'
import PokemonCard from '../components/PokemonCard/PokemonCard'
import FavoritarButton from '../components/FavoritarButton/FavoritarButton'
import Card from '../components/Card/Card'
import useFavoritos from '../hooks/useFavoritos'
export default function Favoritos() {
  const { favoritos } = useFavoritos()
  return <><p className="text-xs tracking-widest text-rose-600 dark:text-rose-400">SUA COLEÇÃO PESSOAL</p><h1 className="mt-3 font-display text-4xl font-semibold">Seus favoritos</h1><p className="mb-8 mt-4 text-sm text-zinc-500 dark:text-zinc-400">{favoritos.length} {favoritos.length === 1 ? 'Pokémon salvo' : 'Pokémon salvos'} neste navegador. Sem conta ou cadastro.</p>{favoritos.length === 0 ? <Card><div className="py-10 text-center"><span aria-hidden="true" className="text-4xl text-rose-500">♡</span><h2 className="mt-4 font-display text-2xl font-semibold">Sua coleção está começando.</h2><p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">Abra os detalhes de um Pokémon e adicione aos favoritos.</p><Link className="mt-6 inline-block font-semibold text-rose-600 underline dark:text-rose-400" to="/explorar">Encontrar meu primeiro favorito ↗</Link></div></Card> : <div className="grid gap-5 xl:grid-cols-2">{favoritos.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon}><div className="flex flex-wrap items-center gap-4"><Link to={`/pokemon/${pokemon.id}`} className="text-sm font-semibold text-rose-600 underline dark:text-rose-400" aria-label={`Ver detalhes de ${pokemon.name}`}>Ver detalhes ↗</Link><FavoritarButton pokemon={pokemon} /></div></PokemonCard>)}</div>}</>
}
