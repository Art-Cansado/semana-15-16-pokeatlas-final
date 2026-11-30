import Button from '../Button/Button'
import useFavoritos from '../../hooks/useFavoritos'
export default function FavoritarButton({ pokemon }) {
  const { favoritos, alternarFavorito } = useFavoritos()
  const salvo = favoritos.some((item) => item.id === pokemon.id)
  return <Button variant={salvo ? 'secondary' : 'primary'} aria-pressed={salvo} onClick={() => alternarFavorito(pokemon)}>{salvo ? '♥ Remover dos favoritos' : '♡ Adicionar aos favoritos'}</Button>
}
