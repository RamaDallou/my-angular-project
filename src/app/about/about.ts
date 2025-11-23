import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Navbar } from '../shared/navbar/navbar.js';
import { Footer } from "../shared/footer/footer";


@Component({
  selector: 'app-about',
    standalone:true,
  imports: [Navbar],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

}
