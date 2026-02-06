import { Alumno} from "../../models/alumno";

export interface AlumnosState {
    list:Alumno[]
    loading: boolean
}

export const initialAlumnosState: AlumnosState = {
    list: [],
    loading: false
}