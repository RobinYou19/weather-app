import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],   // <-- for date pipe
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentTime = signal(new Date());
  constructor() {
    setInterval(() => this.currentTime.set(new Date()), 1000);
  }
}