import { Routes } from '@angular/router';
import { InicioComponent } from '../sections/inicio/inicio.component';
import { PreparacionEntornoComponent } from '../sections/preparacion-entorno/preparacion-entorno.component';
import { InstalacionComponent } from '../sections/instalacion/instalacion.component';
import { EstructuraComponent } from '../sections/estructura/estructura.component';
import { ComponentesComponent } from '../sections/componentes/componentes.component';
import { EjemploAppComponent } from '../sections/ejemplo-app/ejemplo-app.component';
import { DespliegueComponent } from '../sections/despliegue/despliegue.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'preparacion-entorno', component: PreparacionEntornoComponent },
  { path: 'instalacion', component: InstalacionComponent },
  { path: 'estructura', component: EstructuraComponent },
  { path: 'componentes', component: ComponentesComponent },
  { path: 'ejemplo-app', component: EjemploAppComponent },
  { path: 'despliegue', component: DespliegueComponent },
  { path: '**', redirectTo: '' }
];
