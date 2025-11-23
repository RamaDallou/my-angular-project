import { Routes } from '@angular/router';
import { Index } from './home/index/index.js';
import { About } from './about/about.js';
import { Service } from './service/service.js';
import { Contact } from './contact/contact.js';

export const routes: Routes = [
    {path:'',component:Index},
    {path:'about',component:About},
    {path:'service', component:Service},
    {path:'contact',component:Contact}
];
