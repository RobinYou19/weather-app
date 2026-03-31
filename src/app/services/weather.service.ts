import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  #http = inject(HttpClient);
  private apiKey = 'a311e7d82ca36701ece9ff6ee698b26b';

  getWeather(city: string): Observable<any> {
    return this.#http.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`)
      .pipe(map(res => res));
  }
}