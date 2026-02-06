import {createReducer, on} from "@ngrx/store";
import { initialAlumnosState } from "./alumnos.state";
import * as AlumnosActions from './alumnos.actions';

export const alumnosReducer = createReducer(
    initialAlumnosState,    
    on(AlumnosActions.loadAlumnos, (state) => ({
        ...state,
        loading: true
    })),
    on(AlumnosActions.loadAlumnosSuccess, (state, { alumnos }) => ({
        ...state,
        loading: false,
        list:alumnos
    })),
    on(AlumnosActions.createAlumnoSuccess, (state, { alumno }) => ({
        ...state,
        list: [...state.list, alumno]
    })),
    on(AlumnosActions.updateAlumnoSuccess, (state, { alumno }) => ({
        ...state,
        list: state.list.map(a => (a.id === alumno.id ? alumno : a))
    })),
    on(AlumnosActions.deleteAlumnoSuccess, (state, { id }) => ({
        ...state,
        list: state.list.filter(a => a.id !== id)
    }))
)