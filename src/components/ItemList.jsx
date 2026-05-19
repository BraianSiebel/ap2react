import React from 'react';
import { ItemCard } from './ItemCard';

export function ItemList({ items }) {
    if (!items || items.length === 0) return <p className="text-center text-gray-500 mt-8 font-semibold">Nenhum pokemon encontrado</p>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => (
                <ItemCard key={item.name} name={item.name} url={item.url} />
            ))}
        </div>
    );
}