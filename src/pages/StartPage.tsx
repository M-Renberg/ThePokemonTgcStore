import PokemonSlider from "../components/PokemonCards/PokemonSlider";
import './StartPage.css';

export default function StartPage() {


    return <>
        <article id="StartpageWelcome">
            <h2>Welcome to the best Pokémon TCG site!</h2>
            <p>Feel free to browes out collection!</p>
        </article>
        <PokemonSlider />
    </>
}
