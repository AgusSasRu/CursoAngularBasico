import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dni',
  imports: [FormsModule],
  templateUrl: './dni.component.html',
  styleUrl: './dni.component.css'
})
export class DniComponent {
  titulo: string 
  numero!:number | null;
  letra!:string

  static readonly secuenciaLetrasDNI = "TRWAGMYFPDXBNJZSQVHLCKE";

  constructor(){
    this.titulo = "CALCULAR LA LETRA DEL DNI"
    this.numero = null;
    this.letra = "";    
  }

  calcularLetraDNI(){
    console.log(`El DNI es: ${this.numero}`);
    if(this.numero != null){
      let radioSeleccionado = <HTMLInputElement> document.querySelector('[name="prefijo"]:checked');  
      console.log(`Valor seleccionado ${radioSeleccionado.value}`);

      if(radioSeleccionado.value != 'sin')
      {
        let numaux:number = parseInt(radioSeleccionado.value + this.numero);
        let resto:number = numaux%DniComponent.secuenciaLetrasDNI.length;
        this.letra = DniComponent.secuenciaLetrasDNI.charAt(resto);
      }  
      else
      {

      }
    }
  }
}
