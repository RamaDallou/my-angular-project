import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar.js';
import { Footer } from './footer/footer.js';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,Navbar,Footer
  ],
  exports:[
    Navbar,Footer
  ]

})
export class SharedModule { }
