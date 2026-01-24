import type { PokemonData } from "./PokemonData";
import useFetchJson from '../../utils/useFetchJson'
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';
import './PokemonSlider.css';

const responsiveSettings = [
    {
        breakpoint: 800,
        settings: { slidesToShow: 3, slidesToScroll: 1 }
    },
    {
        breakpoint: 500,
        settings: { slidesToShow: 2, slidesToScroll: 1 }
    }
];

const slideProperties = {
    duration: 3000,
    transitionDuration: 500,
    infinite: true,
    easing: 'ease-out',
    autoplay: true,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1
};

export default function PokemonSlider() {

    const pokemonList = useFetchJson<PokemonData[]>('/json/data1.json');

    if (!pokemonList) {
        return <p>Laddar bilder...</p>;
    }

    const images = pokemonList.map(p => p.images.large);

    return (
        <div id="StartPageSlider" className="slider-wrapper" style={{ width: '90%', margin: '0 auto', paddingTop: '20px' }}>
            <Slide {...slideProperties} responsive={responsiveSettings}>
                {images.map((url, index) => (
                    <div key={index}>
                        {url && (
                            <div className="slide-image" style={{ backgroundImage: `url(${url})` }}></div>
                        )}
                    </div>
                ))}
            </Slide>
        </div>
    );
}