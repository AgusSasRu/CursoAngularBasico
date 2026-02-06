import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Alumno } from '../../models/alumno';
import { AlumnoService } from '../../services/alumno.service';
import { Observer } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import * as AlumnosActions from '../../alumnos/store/alumnos.actions';
import { Store } from '@ngrx/store';
import { AlumnosState } from '../../alumnos/store/alumnos.state';

@Component({
  selector: 'app-forumulario-alumno',
  imports: [FormsModule],
  templateUrl: './forumulario-alumno.component.html',
  styleUrl: './forumulario-alumno.component.css'
})
export class ForumularioAlumnoComponent implements OnInit {
  alumno!: Alumno
  alumnoSvc: AlumnoService = inject(AlumnoService)
  observer: Observer<Alumno>
  editando!: Boolean
  store: Store<AlumnosState> = inject(Store)
  
  constructor(private router: Router, private ruta: ActivatedRoute) {
    this.alumno = new Alumno()
      
    this.observer = {
      complete: () => console.log('Ha terminado'),
      next: (alumno) => {
        console.log(alumno.id)        
        if(this.editando) {
          this.store.dispatch(AlumnosActions.updateAlumnoSuccess({ alumno }))
        } else {
          this.store.dispatch(AlumnosActions.createAlumnoSuccess({ alumno }))
        }
        alert(`El alumno ${alumno.nombre} ${alumno.apellido} ha sido ${this.editando ? 'modificado' : 'insertado'} correctamente`)
        this.router.navigateByUrl("/alumnos")
        sessionStorage.clear()        
      },
      error: (error) => console.error(`error = ${error}`)
    }
  }

  async ngOnInit(): Promise<void> {
    let alumnoedicion!: Alumno | null

    /*OPCIÓN 1*/
    alumnoedicion = this.alumnoSvc.alumnoEnEdicion
    //this.alumnoSvc.limpiarAlumnoEnEdicion()

    /*OPCIÓN 2*/
    if (alumnoedicion == null) {
      let alumnoSerialized = sessionStorage.getItem("alumnoed")
      alumnoedicion = JSON.parse(alumnoSerialized!)
      sessionStorage.removeItem("alumnoed")
    }

    /*OPCIÓN 3*/
    if (alumnoedicion == null) {
      let alumnoId = this.ruta.snapshot.paramMap.get('id')
      if (alumnoId != null) {
        await this.alumnoSvc.leerAlumnoPorId(+alumnoId).subscribe({
          complete: () => console.log('Ha terminado'),
          next: (alumno) => {
            console.log(alumno.id)
            alumnoedicion = alumno
            //this.alumno = alumno
            //this.editando = true
          },
          error: (error) => console.error(`error = ${error}`)
        })
      }
    }

    if (alumnoedicion != null) {
      this.alumno = {...alumnoedicion}
      this.editando = true
    }
  }



  crearAlumno() {
    this.alumnoSvc.crearAlumno(this.alumno).subscribe(this.observer)
  }

  modificarAlumno() {
    this.alumnoSvc.modificarAlumno(this.alumno).subscribe(this.observer)
  }
}
