import { Component, inject, OnInit } from '@angular/core';
import { AlumnoService } from '../../services/alumno.service';
import { Alumno } from '../../models/alumno';
import { AsyncPipe, DatePipe } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core'
import { heroTrashSolid } from '@ng-icons/heroicons/solid';
import { bootstrapPencilFill } from '@ng-icons/bootstrap-icons';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AlumnosActions from '../../alumnos/store/alumnos.actions';
import { Observable, take } from 'rxjs';


@Component({
  selector: 'app-alumno',
  imports: [DatePipe, NgIcon, RouterLink, AsyncPipe],
  templateUrl: './alumno.component.html',
  styleUrl: './alumno.component.css',
  providers: [
    provideIcons({
      heroTrashSolid,
      bootstrapPencilFill
    })
  ]
})
export class AlumnoComponent implements OnInit{

  alumnoSvc:AlumnoService = inject(AlumnoService)
  alumnoList!:Array<Alumno>
  alumnoObs!:Observable<Alumno>
  store = inject(Store);

  alumnosRedux$ = this.store.select(state => state.alumnos.list)
  loading$ = this.store.select(state => state.alumnos.loading)

  constructor(private router:Router){
  }

  ngOnInit(): void {
    this.alumnosRedux$.pipe(take(1)).subscribe((alumnos) => {

      if (alumnos.length === 0) {
            this.store.dispatch(AlumnosActions.loadAlumnos());
            this.getAlumnosFromService()
      }
    });
  }

  getAlumnosFromService(){
    this.alumnoSvc.leerTodosLosAlumnos().subscribe({
      complete: () => {console.log("comunicaión completada");},
      error: (error_rx) => console.error(error_rx),
      next: (alumnos) => {
        //quiero mostrar los ids de los alumnos rx
        alumnos.forEach( alumno => {console.log(alumno.id);})
        this.alumnoList = alumnos;
        this.store.dispatch(AlumnosActions.loadAlumnosSuccess({ alumnos }));
      }
    });
  }

  borrarAlumno(alumno:Alumno){
    if(confirm(`¿Desea eliminar el alumno ${alumno.id} - ${alumno.nombre} ${alumno.apellido}?`)) {
      this.alumnoSvc.borrarAlumnoPorId(alumno.id).subscribe({
      complete: () => console.log('Comunicación terminada'),
      next: () => {
        console.log(`El alumno ${alumno.id} ha sido eliminado`)
        //Opción 1
        //let alumnoIndex = this.alumnoList.indexOf(alumno)
        //this.alumnoList.splice(alumnoIndex, 1)
        //Opción 2
        //this.alumnoList = this.alumnoList.filter(a => a.id != alumno.id)
        this.store.dispatch(AlumnosActions.deleteAlumnoSuccess({ id: alumno.id }))
      },
      error: (error_rx) => console.error(error_rx)
    });
    }
    else{
    }
  }

  modificarAlumno(alumno:Alumno) {
    console.log('Ha tocado editar el ' + alumno.id);
    //OPCIÓN 1)
    this.alumnoSvc.setAlumnoEnEdicion(alumno)
    this.router.navigate(['/alumno/edit', alumno.id]);
    //OPCIÓN 2)
    //sessionStorage.setItem("alumnoed", JSON.stringify(alumno))
    //this.router.navigate(["/alumno/form/edit", alumno.id])
    //////OPCIÓN 3)
    //this.router.navigateByUrl(`/alumno/edit/${alumno.id}`);
  }  
}
