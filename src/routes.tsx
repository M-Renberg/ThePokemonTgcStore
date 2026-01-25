import type { JSX } from 'react';
import StartPage from './pages/StartPage'
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import Notfound from './pages/NotFound';

interface Route {
    element: JSX.Element;
    path: string;
    menuLabel?: string;
}

const routes: Route[] = [
    { element: <StartPage />, path: '/', menuLabel: 'Start' },
    { element: <Products />, path: '/Products', menuLabel: 'Products' },
    { element: <CartPage />, path: '/cart' },
    { element: <Notfound />, path: '*' }
];

export default routes;