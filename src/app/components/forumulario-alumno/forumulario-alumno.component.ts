import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Alumno } from '../../models/alumno';
import { AlumnoService } from '../../services/alumno.service';
import { firstValueFrom, Observer } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AlumnoActions from '../../alumnos/store/alumnos.actions';

@Component({
  selector: 'app-forumulario-alumno',
  imports: [FormsModule],
  templateUrl: './forumulario-alumno.component.html',
  styleUrl: './forumulario-alumno.component.css'
})
export class ForumularioAlumnoComponent implements OnInit {
  alumno!:Alumno  
  alumnoSvc:AlumnoService=inject(AlumnoService)
  observer:Observer<Alumno>
  editando!:boolean
  store = inject(Store)

  constructor(private router:Router, private ruta:ActivatedRoute){
    this.alumno = new Alumno()

    this.observer = {
      complete: () => console.log('Ha terminado'),
      error: (error) => console.error(`error = ${error}`),
      next: (alumno) => {
        console.log(alumno.id)
        if(this.editando) {
          this.store.dispatch(AlumnoActions.updateAlumnoSuccess({alumno}))
        } else {
          this.store.dispatch(AlumnoActions.createAlumnoSuccess({alumno}))
        }        
        alert(`El alumno ${alumno.nombre} ${alumno.apellido} ha sido ${this.editando ? 'editado' : 'insertado'} correctamente`)
        this.router.navigateByUrl("/alumnos")
        sessionStorage.clear()
      }      
    }
  }

  async ngOnInit(): Promise<void> {
    let alumnoed : Alumno|null = null

    //OPCIÓN 1
    alumnoed = this.alumnoSvc.getAlumnoEnEdicion();
    if(alumnoed != null){
      this.alumno = alumnoed      
    }

    //OPCIÓN 2
    let alumnoSerialized = sessionStorage.getItem("alumnoed")
    if(alumnoSerialized != null){
      alumnoed = JSON.parse(alumnoSerialized)
      sessionStorage.removeItem("alumnoed")      
    }

    //OPCIÓN 3
    let alumnoId = this.ruta.snapshot.paramMap.get('id');    
    if(alumnoId != null){
      alumnoed = await firstValueFrom(this.alumnoSvc.leerAlumnoPorId(+alumnoId))
    }
    
    if(alumnoed != null){
      this.alumno = alumnoed
      this.editando = true
    }
  }

  crearAlumno(){
    this.alumnoSvc.crearAlumno(this.alumno).subscribe(this.observer)
  }

  modificarAlumno(){
    this.alumnoSvc.modificarAlumno(this.alumno).subscribe(this.observer)
  }
}
