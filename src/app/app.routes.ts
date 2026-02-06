import { Routes } from '@angular/router';
import { DniComponent } from './components/dni/dni.component';
import { ImcComponent } from './components/imc/imc.component';
import { AlumnoComponent } from './components/alumno/alumno.component';
import { ForumularioAlumnoComponent } from './components/forumulario-alumno/forumulario-alumno.component';
import { JuegopptComponent } from './components/juegoppt/juegoppt.component';

export const routes: Routes = [
    {path: 'dni', component: DniComponent},
    {path: 'imc', component: ImcComponent},
    {path: 'alumnos', component: AlumnoComponent},
    {path: 'alumno/create', component: ForumularioAlumnoComponent},
    {path: 'alumno/edit', component: ForumularioAlumnoComponent},
    {path: 'alumno/edit', component: ForumularioAlumnoComponent},
    {path: 'alumno/edit/:id', component: ForumularioAlumnoComponent},
    {path: 'juegoppt', component: JuegopptComponent},
];
