import type { PokemonData } from "./PokemonData";


export default function Pokemon({ name, types, images, price, stock, rarity, flavorText }: PokemonData) {

    let inStock: number;

    if (typeof stock === 'number') {
        inStock = stock;
    }
    else {
        inStock = 0;
    }

    let cardPrice: number;
    if (typeof price === 'number') {
        cardPrice = price;
    }
    else {
        cardPrice = 0;
    }



    return <section>
        <img src={images.small} alt={"image of" + name} />
        <div className="card-info-container">
            <h2>{name.slice(0, 1).toUpperCase() + name.slice(1)}</h2>
            <p>Rarity: {rarity}</p>
            <p>{flavorText}</p>
            <p>Type: {types}</p>
            <p>Price: {cardPrice}</p>
            <p>Stock: {inStock}</p>
        </div>
    </section>
}