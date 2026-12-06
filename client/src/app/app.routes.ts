import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Product } from './pages/product/product';
import { Contact } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ListCar } from './pages/list-car/list-car';
import { BuyCar } from './pages/buy-car/buy-car';
import { EditCar } from './pages/edit-car/edit-car';
import { Error } from './pages/error/error';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'about', component: About},
    {path: 'product', component: Product},
    {path: 'contact', component: Contact},
    {path: 'users/login', component: Login},
    {path: 'users/register', component: Register},
    {path: 'list_car', component: ListCar},
    {path: 'buy_car', component: BuyCar},
    {path: 'edit_car/:id', component: EditCar},
    {path: '**', component: Error}
];