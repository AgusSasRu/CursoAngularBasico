import { createAction, props } from "@ngrx/store";
import { Alumno } from "../../models/alumno";

export const loadAlumnos = createAction('[Alumnos] Load');

export const loadAlumnosSuccess = createAction('[Alumnos] Load Success', props<{alumnos:Alumno[]}>());

export const createAlumnoSuccess = createAction('[Alumno] Create Success', props<{alumno:Alumno}>());

export const updateAlumnoSuccess = createAction('[Alumno] Update Success', props<{alumno:Alumno}>());

export const deleteAlumnoSuccess = createAction('[Alumno] Delete Success', props<{id:number}>());