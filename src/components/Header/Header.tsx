import { Link, NavLink } from 'react-router-dom';
import routes from '../../routes';
import CartIcon from '../CartIcon';

import './Header.css'


export default function Header() {
    return <header>

        <Link to="/">
            <h1 id="header-logo">The Pokémon TCG Store</h1>
        </Link>

        <nav>
            {routes.filter(x => x.menuLabel)
                .map(({ menuLabel, path }, i) =>
                    <NavLink key={i} to={path}>{menuLabel}</NavLink>)}
            <CartIcon />
        </nav>
    </header>;
}
//byta plats på nev och logo?????? kanske när jag gör varukorg