import React, { useState, useEffect } from 'react';
import { fetchPokemonDetails } from '../services/api';

export function ItemCard({ name, url }) {
    const [details, setDetails] = useState(null);

    useEffect(() => {
        fetchPokemonDetails(url).then(setDetails).catch(console.error);
    }, [url]);

    if (!details) return <div className="p-4 border border-slate-800 rounded-3xl shadow-sm animate-pulse h-56 bg-slate-800/50"></div>;

    return (
        <div className="group p-6 rounded-3xl bg-slate-800/60 backdrop-blur-md border border-slate-700/50 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 hover:-translate-y-2 hover:bg-slate-800 transition-all duration-300 flex flex-col items-center cursor-pointer">
            <div className="relative w-28 h-28 flex justify-center items-center mb-4">
                <div className="absolute inset-0 bg-slate-700/50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
                <img 
                    src={details.sprites.other['official-artwork'].front_default || details.sprites.front_default} 
                    alt={name} 
                    className="relative z-10 w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]" 
                />
            </div>
            
            <h3 className="text-xl font-bold capitalize text-slate-100 mb-3">{name}</h3>
            
            <div className="flex gap-2 w-full justify-center flex-wrap">
                {details.types.map((typeInfo) => (
                    <span 
                        key={typeInfo.type.name} 
                        className="px-3 py-1 text-xs font-bold text-slate-300 bg-slate-950/80 rounded-full uppercase tracking-wider shadow-inner border border-slate-700/50"
                    >
                        {typeInfo.type.name}
                    </span>
                ))}
            </div>
        </div>
    );
}