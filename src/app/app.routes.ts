import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Home } from './components/home/home';
import { ProductList } from './components/product-list/product-list';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'product-list',
        component: ProductList
    }
];
