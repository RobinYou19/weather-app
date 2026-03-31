// src/app/components/home/home.component.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { WeatherService } from '../../services/weather.service';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let component: HomeComponent;
  let weatherServiceSpy: Partial<WeatherService>;

  beforeEach(async () => {
    weatherServiceSpy = {
      getWeather: vi.fn().mockReturnValue(of({
        name: 'Paris',
        sys: { country: 'FR' },
        weather: [{ description: 'Sunny', icon: '01d' }],
        main: { temp: 25, feels_like: 24, temp_min: 20, temp_max: 27 },
        wind: { speed: 3 },
        clouds: { all: 10 },
        visibility: 10000
      }))
    };

    await TestBed.configureTestingModule({
      imports: [HomeComponent], // standalone component
      providers: [
        { provide: WeatherService, useValue: weatherServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display weather after search', () => {
    component.city.setValue('Paris'); // set the FormControl value
    component.search();               // call the correct method
    fixture.detectChanges();
    expect(component.weather()?.main?.temp).toBe(25); // match your data structure
  });
});