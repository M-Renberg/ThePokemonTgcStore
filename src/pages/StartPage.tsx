import PokemonSlider from "../components/PokemonCards/PokemonSlider";
import './StartPage.css';

export default function StartPage() {


    return <>
        <article className="start-page-welcome">
            <h2>Welcome to the best Pokémon TCG site!</h2>
            <p>Feel free to browes our collection!</p>
        </article>
        <PokemonSlider />
        <article className="start-page-second-arc">
            <h2>We're right now working on adding booster packs to our site!</h2>
            <p>But in the mean while you can check out our big collection of cards that you can buy.</p>
            <p>Be sure to sign out for our newsletter to make sure that you never miss when we get you favorit cards!</p>
        </article>
    </>
}
