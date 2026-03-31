import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],  // <-- allows <router-outlet>
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = '☀️ WeatherApp ☀️';
  currentTime = signal(new Date());
  
  constructor() {
    setInterval(() => this.currentTime.set(new Date()), 1000);
  }
}