import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { WeatherCardComponent } from '../weather-card/weather-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    WeatherCardComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  city = new FormControl<string>('');
  weather = signal<any>(null);

  // ✅ UI state for animation
  uiState = signal<'cold' | 'hot' | 'normal'>('normal');

  constructor(private readonly weatherService: WeatherService) {}

  search() {
    const cityName = this.city.value;
    if (!cityName) return;

    this.weatherService.getWeather(cityName).subscribe(data => {
      console.log('Weather received:', data);

      this.weather.set(data);

      // ✅ trigger animation
      this.applyTemperatureState(data);
    });
  }

  // ✅ THIS WAS MISSING
  applyTemperatureState(data: any) {
    const temp = data?.main?.temp;

    console.log( 'applytemperature', temp);

    if (temp == null) return;

    if (temp <= 10) {
      this.uiState.set('cold');
    } else if (temp >= 25) {
      this.uiState.set('hot');
    } else {
      this.uiState.set('normal');
    }

    console.log('UI state:', this.uiState());
  }

  onDummy(event: any) {
    console.log('Dummy event triggered', event);
  }

  get temperature() {
    return this.weather()?.main?.temp ?? 0;
  }
}