import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'b37e3f838383cf64afcc158cef90eaf1';
  private apiURL = 'http://api.weatherstack.com/current';


  constructor(private http: HttpClient) { }

  getWeather(city: string) {
    const url = `${this.apiURL}?access_key=${this.apiKey}&query=${city}`;
    return this.http.get(url);
  }
}
