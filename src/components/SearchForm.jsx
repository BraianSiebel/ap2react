import React from 'react';

export function SearchForm({ search, setSearch }) {
    return (
        <div className="mb-10 flex justify-center">
            <div className="relative w-full max-w-xl">
                <input
                    type="text"
                    placeholder="Busque por um Pokémon..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-6 pr-4 py-4 text-lg text-slate-100 placeholder-slate-500 bg-slate-900/80 backdrop-blur-sm border-2 border-slate-800 rounded-2xl shadow-lg focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20 transition-all"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </div>
    );
}