import type { PokemonData } from './PokemonData';
import './PokemonDetails.css';
import { useCart } from '../context/CartContext';

interface DetailsProps {
    pokemon: PokemonData;
}

export default function PokemonDetails({ pokemon }: DetailsProps) {

    const { addToCart } = useCart();

    return (
        <div className="details-container">

            <div className="details-header">
                <h2>{pokemon.name}</h2>
                <img
                    src={pokemon.images.large}
                    alt={pokemon.name}
                    className="details-image"
                />
            </div>

            <div>
                <p><strong>Typ:</strong> {pokemon.types?.join(', ') || 'N/A'}</p>
                <p><strong>HP:</strong> {pokemon.hp}</p>
                <p><strong>Pris:</strong> {pokemon.price} kr</p>

                {pokemon.attacks && (
                    <>
                        <h4>Attacks:</h4>
                        <ul className="attacks-list">
                            {pokemon.attacks.map((atk, index) => (
                                <li key={index} className="attack-item">
                                    <strong>{atk.name}</strong>
                                    {atk.damage && ` (${atk.damage})`}
                                    <br />
                                    <small>{atk.text}</small>
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                <button className="buy-button"
                    onClick={() => {
                        addToCart(pokemon);
                        alert('item has been added')
                    }}>
                    Add to cart
                </button>
            </div>
        </div>
    );
}