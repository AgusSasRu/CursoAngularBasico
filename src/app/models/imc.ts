import { TipoIMC } from "./tipo-imc";

export class Imc {
  peso:number;
  altura:number;
  imc:number;
  categoria:TipoIMC;
  lectura:string;
  foto:string;

  constructor(){
    this.peso = 0;
    this.altura = 0;
    this.imc = 0;
    this.categoria = TipoIMC.Desnutrido;
    this.lectura = "";
    this.foto = "";
  }

  clonar() : Imc{    
    let nuevoImc = new Imc();
    nuevoImc.peso = this.peso;
    nuevoImc.altura = this.altura;
    nuevoImc.imc = this.imc;
    nuevoImc.categoria = this.categoria;
    nuevoImc.lectura = this.lectura;
    nuevoImc.foto = this.foto;

    return nuevoImc;

  }
}
