import { useState } from 'react'
import useFetchJson from '../utils/useFetchJson'
import type { PokemonData } from '../components/PokemonCards/PokemonData'
import Select from '../components/Selected'
import Pokemon from '../components/PokemonCards/PokemonDisplayLayout'
import './Products.css'
import '../utils/Modal.css'
import Modal from '../utils/Modal'
import PokemonDetails from '../components/PokemonCards/PokemonDetails'
import { useCart } from '../components/context/CartContext'



export default function Products() {
    const [searchCard, setSeachCard] = useState("");
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('A-Z');
    const [filterType, setFilterTyp] = useState('All')

    const [selectedPokemon, setSelectedPokemon] = useState<PokemonData | null>(null);

    const pokemons = useFetchJson<PokemonData[]>('/json/data1.json');

    const { addToCart } = useCart();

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
        <div className="pokemon-filter-bar">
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
                onChange={(e) => setSeachCard(e.target.value)}
            />
        </div>
        <div className="pokemon-card-while-browsing">
            {
                pokemons
                    .filter(({ supertype }) =>
                        filterCategory === 'All' || supertype === filterCategory)
                    .filter(({ types }) =>
                        filterType === 'All' || types?.includes(filterType))
                    .filter(({ name }) => {
                        const nameLower = name.toLocaleLowerCase();
                        const searchLower = searchCard.toLocaleLowerCase();
                        return nameLower.includes(searchLower);
                    })
                    .sort(sortPokemons)
                    .map((props, i) => (
                        <div key={i} >
                            <Pokemon {...props} />
                            <button className='read-more-btn' onClick={() => setSelectedPokemon(props)}>Read more</button>
                            <button className='buy-btn' onClick={() => {
                                addToCart(props)
                            }}>Add to cart</button>
                        </div>
                    ))
            }
        </div>
        <Modal
            isOpen={!!selectedPokemon}
            onClose={() => setSelectedPokemon(null)}
        >
            {selectedPokemon && (
                <PokemonDetails pokemon={selectedPokemon} />
            )}
        </Modal>

    </>;

}