import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ejemplo-app',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ejemplo-app.component.html',
  styleUrl: './ejemplo-app.component.css'
})
export class EjemploAppComponent implements AfterViewInit, OnDestroy {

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

    const headerOffset = 100; // altura aproximada de tu cabecera
    const rect = el.getBoundingClientRect();
    const offsetTop = rect.top + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}
