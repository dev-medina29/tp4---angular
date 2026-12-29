import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [RouterLink,RouterOutlet],
  standalone:true
})
export class App {
  email: string ="medina@gmail.com"
}
