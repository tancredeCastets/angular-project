import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ficheLogement } from '../../_services/fiche-logement';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  locations: any[] = [];

  constructor(
    private ficheLogementService: ficheLogement,
    private router: Router
  ) {}

  ngOnInit() {
    this.ficheLogementService.getAllLogements().subscribe(
      (data) => {
        this.locations = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des logements:', error);
        this.router.navigate(['/**']); 
      }
    );
  }
}
