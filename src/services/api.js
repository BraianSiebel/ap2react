export const POKE_API_BASE_URL = 'https://pokeapi.co/api/v2/pokemon?limit=150';

export const fetchPokemonDetails = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Erro ao buscar detalhes');
    return response.json();
};