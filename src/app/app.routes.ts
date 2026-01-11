import { Routes } from '@angular/router';
import { Home } from './home/home'
import { Profile} from './profile/profile'
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    {
        path: 'home',
        component: Home
    },
    {
        path: 'profile',
        component: Profile
    },
    {
        path: 'dashboard',
        component: Dashboard
    }
];
