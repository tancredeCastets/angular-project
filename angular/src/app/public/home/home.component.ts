import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  locations = [
    { id: '1', title: 'Titre de la location' },
    { id: '2', title: 'Titre de la location' },
    { id: '3', title: 'Titre de la location' },
    { id: '4', title: 'Titre de la location' },
    { id: '5', title: 'Titre de la location' },
    { id: '6', title: 'Titre de la location' }
  ];
}
