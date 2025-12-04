// src/app/app.ts
import { Component, HostListener } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  Router
} from '@angular/router';
import { NgIf } from '@angular/common';   

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIf                     
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // controla si se muestra el botón de scroll-to-top
  showScrollTop = false;

  constructor(public router: Router) {}

  // ¿estamos en la home (ruta '')?
  get isHome(): boolean {
    return this.router.url === '/' || this.router.url === '';
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.showScrollTop = window.scrollY > 300;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

