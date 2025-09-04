import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error',
  standalone: false,
  templateUrl: './error.html',
  styleUrls: ['./error.css']
})
export class ErrorComponent {
  constructor(private router: Router) {}

  retourAccueil() {
    this.router.navigate(['/home']);
  }
}
