import { useState } from 'react'
import useFetchJson from '../utils/useFetchJson'
import type { PokemonData } from '../components/PokemonCards/PokemonData'
import Select from '../components/Selected'
import Pokemon from '../components/PokemonCards/PokemonDisplayLayout'
import './Products.css'
import '../utils/Modal.css'
import Modal from '../utils/Modal'

export default function Products() {
    const [searchCard, setSeachCard] = useState("");
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('A-Z');
    const [filterType, setFilterTyp] = useState('All')

    const [selectedPokemon, setSelectedPokemon] = useState<PokemonData | null>(null);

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
                onChange={(e) => setSeachCard(e.target.value)}
            />
        </div>
        <div id="pokemonCardWhileBrowsing">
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
                        <div
                            key={i}
                            onClick={() => setSelectedPokemon(props)}
                            style={{ cursor: 'pointer' }}
                        >
                            <Pokemon {...props} />
                        </div>
                    ))
            }
        </div>
        <Modal
            isOpen={!!selectedPokemon}
            onClose={() => setSelectedPokemon(null)}
        >
            {selectedPokemon && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#333' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h2>{selectedPokemon.name}</h2>
                        <img
                            src={selectedPokemon.images.large}
                            alt={selectedPokemon.name}
                            style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
                        />
                    </div>
                    <div>
                        <p><strong>Typ:</strong> {selectedPokemon.types?.join(', ') || 'N/A'}</p>
                        <p><strong>HP:</strong> {selectedPokemon.hp}</p>
                        <p><strong>Pris:</strong> {selectedPokemon.price} kr</p>

                        {selectedPokemon.attacks && (
                            <>
                                <h4>Attacks:</h4>
                                <ul style={{ paddingLeft: '20px' }}>
                                    {selectedPokemon.attacks.map((atk, index) => (
                                        <li key={index} style={{ marginBottom: '5px' }}>
                                            <strong>{atk.name}</strong>
                                            {atk.damage && ` (${atk.damage})`}
                                            <br />
                                            <small>{atk.text}</small>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}

                        <button
                            style={{
                                marginTop: '20px',
                                padding: '10px 20px',
                                backgroundColor: '#ffcb05',
                                border: 'none',
                                borderRadius: '5px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                width: '100%'
                            }}
                        >
                            Lägg i varukorg
                        </button>
                    </div>
                </div>
            )}
        </Modal>

    </>;

}