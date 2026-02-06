import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RUTA_SERVICIO_ALUMNOS } from '../config/app';
import { Observable } from 'rxjs';
import { Alumno } from '../models/alumno';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class AlumnoService {
  cabeceras:HttpHeaders = new HttpHeaders({'content-type':'application/json'});
  alumnoEnEdicion:Alumno|null

  constructor(private httpClient:HttpClient) {   
    this.alumnoEnEdicion = null; 
  }

  setAlumnoEnEdicion(alumno:Alumno){
    this.alumnoEnEdicion = alumno
  }
  
  getAlumnoEnEdicion ():Alumno|null
  {
    return this.alumnoEnEdicion;
  }

  leerTodosLosAlumnos(): Observable<Array<Alumno>> {
    return this.httpClient.get<Array<Alumno>>(RUTA_SERVICIO_ALUMNOS)
  }

  leerAlumnoPorId(id:number) : Observable<Alumno> {
    return this.httpClient.get<Alumno>(`${RUTA_SERVICIO_ALUMNOS}/${id}`)
  }

  borrarAlumnoPorId(id:number) : Observable<void> {    
    return this.httpClient.delete<void>(`${RUTA_SERVICIO_ALUMNOS}/${id}`)
  }

  crearAlumno(alumno:Alumno) : Observable<Alumno> {
    return this.httpClient.post<Alumno>(RUTA_SERVICIO_ALUMNOS, alumno, {headers:this.cabeceras})
  }

  modificarAlumno(alumno:Alumno) : Observable<Alumno> {
    return this.httpClient.put<Alumno>(`${RUTA_SERVICIO_ALUMNOS}/${alumno.id}`, alumno, {headers:this.cabeceras})
  }
}
