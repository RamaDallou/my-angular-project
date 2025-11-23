import { Component } from '@angular/core';
import { Navbar } from "../../shared/navbar/navbar";
import { SharedModule } from '../../shared/shared-module.js';
import { Footer } from '../../shared/footer/footer.js';

@Component({
  selector: 'app-index',
  standalone:true,
  imports: [Navbar],
  templateUrl:'./index.html',
  styleUrl: './index.css',
})
export class Index {

}
