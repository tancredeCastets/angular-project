import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ficheLogement } from '../../_services/fiche-logement';

@Component({
  selector: 'app-fiche-logement',
  standalone: false,
  templateUrl: './fiche-logement.component.html',
  styleUrls: ['./fiche-logement.component.css']
})
export class FicheLogementComponent implements OnInit {
  logement: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ficheLogementService: ficheLogement
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.ficheLogementService.getLogement(id).subscribe(
        (data) => {
          if (!data) {
            this.router.navigate(['/**']); 
            return;
          }
          this.logement = data;
        },
        (error) => {
          console.error('Erreur lors du chargement du logement:', error);
          this.router.navigate(['/**']);
        }
      );
    });
  }
}
