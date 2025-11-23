import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar.js';
import { Index } from './home/index/index.js';
import { Routes } from '@angular/router';
import { Router } from 'express';
import { Footer } from './shared/footer/footer.js';
import { About } from './about/about.js';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Salone - Beauty Salon');
}
