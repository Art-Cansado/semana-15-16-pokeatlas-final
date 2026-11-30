import { useEffect, useState } from 'react'
import { FavoritosContext } from './FavoritosContext'

function favoritosIniciais() {
  try {
    const salvos = JSON.parse(localStorage.getItem('pokeatlas-favoritos') ?? '[]')
    if (!Array.isArray(salvos)) return []
    return salvos.filter((item, indice, lista) => item && Number.isInteger(item.id) && item.id > 0 && typeof item.name === 'string' && Array.isArray(item.types) && item.types.every((tipo) => typeof tipo?.type?.name === 'string') && Number.isFinite(item.height) && Number.isFinite(item.weight) && lista.findIndex((atual) => atual?.id === item.id) === indice)
  } catch { return [] }
}

export default function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState(favoritosIniciais)
  useEffect(() => {
    try { localStorage.setItem('pokeatlas-favoritos', JSON.stringify(favoritos)) } catch {}
  }, [favoritos])

  function alternarFavorito(pokemon) {
    setFavoritos((atuais) => atuais.some((item) => item.id === pokemon.id)
      ? atuais.filter((item) => item.id !== pokemon.id)
      : [...atuais, {
        id: pokemon.id, name: pokemon.name, height: pokemon.height, weight: pokemon.weight,
        types: pokemon.types.map(({ type }) => ({ type: { name: type.name } })),
        sprites: { front_default: pokemon.sprites?.other?.['official-artwork']?.front_default ?? pokemon.sprites?.front_default ?? null },
      }])
  }
  return <FavoritosContext.Provider value={{ favoritos, alternarFavorito }}>{children}</FavoritosContext.Provider>
}
