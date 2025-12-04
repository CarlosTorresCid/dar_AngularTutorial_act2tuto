import {
  AfterViewInit,
  Component,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-preparacion-entorno',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './preparacion-entorno.component.html',
  styleUrls: ['./preparacion-entorno.component.css']
})
export class PreparacionEntornoComponent implements AfterViewInit, OnDestroy {

  activeSection: string = 'intro';
  private observer!: IntersectionObserver;

  ngAfterViewInit(): void {
    const sections = document.querySelectorAll<HTMLElement>('.observe-section');

    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) this.activeSection = id;
          }
        });
      },
      {
        root: null,
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0
      }
    );

    sections.forEach(section => this.observer.observe(section));
  }

  ngOnDestroy(): void {
    this.observer.disconnect();
  }

  scrollTo(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const headerOffset = 100;
    const rect = el.getBoundingClientRect();
    const offsetTop = rect.top + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}
