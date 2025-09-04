import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { PublicRoutingModule } from './public-routing.module';
import { HomeComponent } from './home/home.component';
import { AProposComponent} from './a-propos/a-propos.component';
import { FicheLogementComponent } from './fiche-logement/fiche-logement.component';
import { PlayoutComponent } from './playout/playout.component';
import { PheaderComponent } from './pheader/pheader.component';
import { ErrorComponent } from '../_utils/error/error';


@NgModule({
  declarations: [
    HomeComponent, FicheLogementComponent, AProposComponent,
    PlayoutComponent, PheaderComponent, ErrorComponent
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    RouterModule
  ]
})
export class PublicModule { }
