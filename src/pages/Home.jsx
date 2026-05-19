import React, { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { POKE_API_BASE_URL } from '../services/api';
import { SearchForm } from '../components/SearchForm';
import { ItemList } from '../components/ItemList';

export function Home() {
    const { data, loading, error } = useFetch(POKE_API_BASE_URL);
    const [search, setSearch] = useState('');

    const filteredPokemons = data?.results.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-950 p-8 font-sans">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-5xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600 drop-shadow-md">
                    Pokédex
                </h1>
                
                <SearchForm search={search} setSearch={setSearch} />
                
                {loading && (
                    <div className="flex justify-center items-center mt-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
                    </div>
                )}
                {error && <p className="text-center text-red-400 font-bold bg-red-950/50 p-4 rounded-lg border border-red-800">Erro: {error}</p>}
                
                {!loading && !error && <ItemList items={filteredPokemons} />}
            </div>
        </div>
    );
}