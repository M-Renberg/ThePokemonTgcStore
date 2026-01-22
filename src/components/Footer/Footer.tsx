import './Footer.css';

export default function Footer() {
    return <footer>
        <p><b>©</b></p><h1>The Pokémon TGC Store</h1><p><b>{new Date().getFullYear()}</b></p>
    </footer>;
}