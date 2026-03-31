import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-card.component.html',
  styleUrls: ['./weather-card.component.css']
})
export class WeatherCardComponent {
  @Input() data: any;
  @Output() dummyEvent = new EventEmitter<string>();

  triggerEvent() {
    if (this.data?.main?.temp > 20) {
      this.dummyEvent.emit('Hot Weather!');
    } else {
      this.dummyEvent.emit('Cold Weather!');
    }
  }
}