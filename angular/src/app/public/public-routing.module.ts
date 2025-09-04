import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlayoutComponent } from './playout/playout.component';
import { HomeComponent } from './home/home.component';
import { AProposComponent } from './a-propos/a-propos.component';
import { FicheLogementComponent } from './fiche-logement/fiche-logement.component';
import { ErrorComponent } from '../_utils/error/error';

const routes: Routes = [
  {
    path: '', component: PlayoutComponent, children: [
      { path: '', redirectTo: 'home', pathMatch: 'full'},
      { path: 'home', component: HomeComponent },
      { path: 'a-propos', component: AProposComponent },
      { path: 'fiche-logement/:id', component: FicheLogementComponent }
    ]
  },
  { path: '**', component: ErrorComponent } 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
