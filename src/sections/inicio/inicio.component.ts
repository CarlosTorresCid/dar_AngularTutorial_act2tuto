import {
  AfterViewInit,
  Component,
  ElementRef,
  QueryList,
  ViewChildren
} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements AfterViewInit {

  // Referencias a las tarjetas de pasos para el efecto scroll-reveal
  @ViewChildren('stepCard') stepCards!: QueryList<ElementRef<HTMLElement>>;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);   // solo se anima la primera vez
          }
        });
      },
      {
        threshold: 0.2 // cuando el 20% de la tarjeta sea visible
      }
    );

    this.stepCards.forEach(card => observer.observe(card.nativeElement));
  }
}

