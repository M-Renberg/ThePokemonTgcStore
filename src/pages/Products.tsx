import { useState } from 'react'
import useFetchJson from '../utils/useFetchJson'
import type { PokemonData } from '../components/PokemonCards/PokemonData'
import Select from '../components/Selected'
import Pokemon from '../components/PokemonCards/PokemonDisplayLayout'
import './Products.css'

export default function Products() {
    const [searchCard, setSeachCard] = useState(""); //sökning
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('A-Z');
    const [filterType, setFilterTyp] = useState('All')

    const pokemons = useFetchJson<PokemonData[]>('/json/data1.json');

    const sortPokemons = (a: PokemonData, b: PokemonData) => {
        switch (sortOrder) {
            case 'A-Z': return a.name.localeCompare(b.name);
            case 'Z-A': return b.name.localeCompare(a.name);
            case 'Price (low - high)': return a.price - b.price;
            case 'Price (high - low)': return b.price - a.price;
            default: return 0;
        }
    }

    return pokemons && <>
        <div id="pokemonFilterBar">
            <h2>Pokemon cards</h2>
            <Select {...{
                label: 'Card Type',
                values: ['All', 'Pokémon', 'Trainer', 'Energy'],
                setter: setFilterCategory
            }} />
            <Select {...{
                label: 'Sort',
                values: ['A-Z', 'Z-A', 'Price (low - high)', 'Price (high - low)'],
                setter: setSortOrder
            }} />
            <Select {...{
                label: 'Energy Type',
                values: ['All', 'Grass', 'Fire', 'Water', 'Lightning', 'Psychic', 'Fighting', 'Darkness', 'Metal', 'Colorless', 'Fairy', 'Dragon'],
                setter: setFilterTyp
            }} />

            <input
                type="text"
                placeholder='Search'
                value={searchCard}
                onChange={(e) => setSeachCard(e.target.value)} //göra en sökning
            />
        </div>
        <div id="pokemonCardWhileBrowsing">
            {
                pokemons
                    .filter(({ supertype }) =>
                        filterCategory === 'All' || supertype === filterCategory)
                    .filter(({ types }) =>
                        filterType === 'All' || types?.includes(filterType)) //includes för att lägga till flera filter!!!
                    .filter(({ name }) => {
                        const nameLower = name.toLocaleLowerCase();
                        const searchLower = searchCard.toLocaleLowerCase();
                        return nameLower.includes(searchLower);
                    }) //sökning med filtrering
                    .sort(sortPokemons)
                    .map((props, i) => <Pokemon key={i} {...props} />)
            }
        </div >
    </>;

}