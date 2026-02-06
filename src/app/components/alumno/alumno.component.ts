import { Component, inject, OnInit } from '@angular/core';
import { AlumnoService } from '../../services/alumno.service';
import { Alumno } from '../../models/alumno';
import { AsyncPipe, DatePipe } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core'
import { heroTrashSolid } from '@ng-icons/heroicons/solid';
import { bootstrapPencilFill } from '@ng-icons/bootstrap-icons';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as AlumnosActions from '../../alumnos/store/alumnos.actions';
import { take } from 'rxjs/internal/operators/take';

@Component({
  selector: 'app-alumno',
  imports: [DatePipe, NgIcon, RouterLink, FormsModule, AsyncPipe],
  templateUrl: './alumno.component.html',
  styleUrl: './alumno.component.css',
  providers: [
    provideIcons({
      heroTrashSolid,
      bootstrapPencilFill
    })
  ]
})
export class AlumnoComponent implements OnInit {

  //Forma Moderna de injección de Servicios
  alumnoSvc: AlumnoService = inject(AlumnoService)
  alumnoList!: Array<Alumno>
  numero: number
  store = inject(Store)

  //la variables reactivas como estos observables, por convención, se nombra con un $ al final del nombre de la variable.
  alumnosRedux$ = this.store.select(state => state.alumnos.list)
  loading$ = this.store.select(state => state.alumnos.loading)

  constructor(private router: Router) {
    this.numero = 1
  }

  ngOnInit(): void {
    this.alumnosRedux$.pipe(take(1)).subscribe((alumnos) => {
      if (alumnos.length === 0) {
        this.store.dispatch(AlumnosActions.loadAlumnos())
        this.getAlumnosFromService()        
      }
    });
  }

  getAlumnosFromService(){
    //Si mi componente recibe datos de un servicio, lo suyo es pedirlos dentro de este método
    this.alumnoSvc.leerTodosLosAlumnos().subscribe({
      complete: () => console.log('Comunicación terminada'),
      next: (alumnos) => {
        console.log('Datos de alumnos recibidos con ' + alumnos.length + ' alumnos')
        this.alumnoList = alumnos
        this.store.dispatch(AlumnosActions.loadAlumnosSuccess({ alumnos }))
      },
      error: (error_rx) => console.error(error_rx)
    });
  }

  borrarAlumno(alumno: Alumno) {
      if(confirm(`¿Desea eliminar el alumno ${alumno.id} - ${alumno.nombre} ${alumno.apellido}?`)) {
      this.alumnoSvc.borrarAlumnoPorId(alumno.id).subscribe({
        complete: () => console.log('Comunicación terminada'),
        next: () => {
          console.log(`El alumno ${alumno.id} ha sido eliminado`)
          //Opción 1
          //let alumnoIndex = this.alumnoList.indexOf(alumno)
          //this.alumnoList.splice(alumnoIndex, 1)
          //Opción 2
          ////this.alumnoList = this.alumnoList.filter(a => a.id != alumno.id)

          this.store.dispatch(AlumnosActions.deleteAlumnoSuccess({ id: alumno.id }))
        },
        error: (error_rx) => console.error(error_rx)
      });
    }
    else {

    }
  }

  modificarAlumno(alumno: Alumno) {
    switch (this.numero) {
      case 1:
        /*OPCIONES PARA COMPARTIR INFO ENTRE COMPONENTES
          1- VÍA SERVICIO, PASÁNDOLE LOS DATOS QUE QUIERAS LUEGO RECUPERAR YA QUE EL SERVICIO SE MANTIENE SIEMPRE INSTANCIADO YA QUE ES UN SINGLETON*/
        this.alumnoSvc.guardarAlumnoEnedicion(alumno)
        this.router.navigateByUrl("/alumno/edit")
        break;

      case 2:
        /*2- VÍA MEMORIA DEL NAVEGADOR (LOCAL STORAGE / SESSION STORAGE)*/
        sessionStorage.setItem("alumnoed", JSON.stringify(alumno))
        this.router.navigateByUrl("/alumno/edit")
        break;

      case 3:
        /*3- AL RECIBIR EL ID DESDE EL OTRO COMPONENTE HACER UNA PETICIÓN AL SERVIDOR POR ID*/
        this.router.navigate(["/alumno/edit", alumno.id])
        break;
    }
  }
}
