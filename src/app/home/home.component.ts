import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../service/weather.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  city: string = '';
  weatherData: any = null;
  errorMessage: string = '';
  savedLocations: any[] = [];

  constructor(private weather: WeatherService){}

  getWeather() {
    this.weatherData = null;
    this.errorMessage = '';

    if (this.city.trim() === '') {
      this.errorMessage = 'Please enter a city name.';
      return;
    }

     this.weather.getWeather(this.city).subscribe({
      next: (data: any) => {
        if (data.success === false || !data.location) {
          this.errorMessage = 'City not found or API error';
        } else {
          this.weatherData = data;
        }
      },
      error: () => {
        this.errorMessage = 'City not found or API error';
      }
    });

}
     addLocation() {
    if (!this.weatherData) return;

    let exists = false;
    for (let i = 0; i < this.savedLocations.length; i++) {
      if (this.savedLocations[i].location.name === this.weatherData.location.name) {
        exists = true;
        break;
      }
    }

    if (exists) {
      this.errorMessage = 'Location already saved!';
      return;
    }

    this.savedLocations.push(this.weatherData);
    this.city = '';
    this.weatherData = null;
    this.errorMessage = '';
  }

   deleteLocation(index: number) {
    this.savedLocations.splice(index, 1);
  }

}
