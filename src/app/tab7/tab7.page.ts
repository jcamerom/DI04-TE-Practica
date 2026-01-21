import { Component, Input, OnInit } from '@angular/core';
import { GestionApiService } from '../services/gestionapi';

@Component({
  selector: 'app-tab7',
  templateUrl: './tab7.page.html',
  styleUrls: ['./tab7.page.scss'],
  standalone: false
})
export class Tab7Page implements OnInit {

    /*Necesitamos que nuestra aplicación funcione tanto para tab6 como para tab7
   * En tab6, pasamos estos 5 parámetros mediante parámetros
   * En tab7, solo se pasan 3 parámetros, datosCategorias y nombresCategorias se recibirán desde la API, pero aunque no recibamos valores
   * como parámetro, se hará uso de estas variables Input(), para que todas nuestras tabs funcionen correctamente.
  */
  //Estas variables se reciben como parámetro desde tab6, pero no desde tab7.
  @Input() datosCategorias: number[] = [];
  @Input() nombresCategorias: string[] = [];

  //Estas variables se reciben como parámetro tanto de tab6 como de tab7
  @Input() backgroundColorCategorias: string[] = [];
  @Input() borderColorCategorias: string[] = [];
  @Input() tipoChartSelected: string = "";

  public nombreTab: string = "tab6";

  constructor() { }

  ngOnInit(): void {

  }

}
