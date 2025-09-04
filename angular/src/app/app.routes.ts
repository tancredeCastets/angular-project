import { Routes } from '@angular/router';
import { authGuard } from './_helpers/auth-guard';

export const routes: Routes = [
    {
        path: '', loadChildren: () => import('./public/public.module')
            .then(m => m.PublicModule)
    },

    { path: '**', component: Error }
];
