import type { JSX } from 'react';
import StartPage from './pages/StartPage'
import Products from './pages/Products';

interface Route {
    element: JSX.Element;
    path: string;
    menuLabel?: string;
}

const routes: Route[] = [
    { element: <StartPage />, path: '/', menuLabel: 'Start' },
    { element: <Products />, path: '/Products', menuLabel: 'Products' }
];

export default routes;