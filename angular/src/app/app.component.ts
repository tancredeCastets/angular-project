import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: "<div style='border: solid 1px red'><br><router-outlet></router-outlet></div>",
})
export class AppComponent {
  protected readonly title = signal('angular');
}
