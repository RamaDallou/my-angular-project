import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Index } from './index/index.js';
import path from 'path';
const routes: Routes = [
  
  {path: '',component:Index},
  {path: 'home',component:Index},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
