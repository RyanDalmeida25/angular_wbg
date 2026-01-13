import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; 
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  standalone: true,

})
export class Dashboard {

}
