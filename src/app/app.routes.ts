import { Routes } from '@angular/router';
import { sixSeven } from "./app"

export const routes: Routes = [
    {
        path: '',
        component: sixSeven
    },
    {
        path: '**',
        component: sixSeven
    },
];
