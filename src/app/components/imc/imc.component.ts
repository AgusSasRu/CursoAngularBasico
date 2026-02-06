import { Imc } from './../../models/imc';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TipoIMC } from '../../models/tipo-imc';

@Component({
  selector: 'app-imc',
  imports: [FormsModule],
  templateUrl: './imc.component.html',
  styleUrl: './imc.component.css'
})
export class ImcComponent {
  titulo: string;
  oImc: Imc;
  imcList: Array<Imc>;
  mediaPeso: number;
  mediaAltura: number;

  static readonly IMG_Desnutrido = "/desnutrido.jpg"
  static readonly IMG_Delgado = "/Delgado.png"
  static readonly IMG_Ideal = "/Ideal.png"
  static readonly IMG_Obesidad = "/Obesidad.png"
  static readonly IMG_Sobrepeso = "/Sobrepeso.png"

  constructor() {
    this.titulo = "CALCULO DEL INDICE DE MASA CORPORAL (IMC)";
    this.oImc = new Imc()
    this.imcList = new Array<Imc>();
    this.mediaPeso = 0;
    this.mediaAltura = 0;
  }

  calcularIMC() {

    this.oImc.imc = this.oImc.peso / (this.oImc.altura * this.oImc.altura)

    if (this.oImc.imc < 16) {
      this.oImc.categoria = TipoIMC.Desnutrido
      this.oImc.lectura = TipoIMC[TipoIMC.Desnutrido]
      this.oImc.foto = ImcComponent.IMG_Desnutrido
    }
    else if (this.oImc.imc >= 16 && this.oImc.imc < 18) {
      this.oImc.categoria = TipoIMC.Delgado;
      this.oImc.lectura = TipoIMC[TipoIMC.Delgado];
      this.oImc.foto = ImcComponent.IMG_Delgado;
    }
    else if (this.oImc.imc >= 18 && this.oImc.imc < 25) {
      this.oImc.categoria = TipoIMC.Ideal;
      this.oImc.lectura = TipoIMC[TipoIMC.Ideal];
      this.oImc.foto = ImcComponent.IMG_Ideal;
    }
    else if (this.oImc.imc >= 25 && this.oImc.imc < 31) {
      this.oImc.categoria = TipoIMC.Sobrepeso;
      this.oImc.lectura = TipoIMC[TipoIMC.Sobrepeso];
      this.oImc.foto = ImcComponent.IMG_Sobrepeso;
    }
    else {
      this.oImc.categoria = TipoIMC.Obesidad;
      this.oImc.lectura = TipoIMC[TipoIMC.Obesidad];
      this.oImc.foto = ImcComponent.IMG_Obesidad;
    }

    let nuevoImc = this.oImc.clonar();
    this.imcList.push(nuevoImc);
    console.table(this.imcList);

    this.mediaPeso = this.calcularMedia(this.imcList.map(i => i.peso));
    this.mediaAltura = this.calcularMedia(this.imcList.map(i => i.altura));
  }

  calcularMedia(numList: Array<number>): number {
    let total: number = 0;
    numList.forEach(i => total += i);
    return total / numList.length;
  }

  ordenarPorImc() {
    this.imcList.sort((a, b) => a.imc - b.imc);
  }

  borrarTablaImc() {
    this.imcList.length = 0;
    this.oImc = new Imc();
    this.mediaPeso = 0;
    this.mediaAltura = 0;
  }

  getColorCategoria(categoria: TipoIMC): string {
    let estilo: string = "";

    switch (categoria) {
      case TipoIMC.Desnutrido:
      case TipoIMC.Obesidad:
        //estilo = "text-danger"
        estilo = "badge bg-danger"
        break;

      case TipoIMC.Delgado:
      case TipoIMC.Sobrepeso:
        //estilo = "text-warning"
        estilo = "badge bg-warning text-dark"
        break

      default:
        //estilo = "text-success"
        estilo = "badge bg-success"
    }

    return estilo;
  }
} 