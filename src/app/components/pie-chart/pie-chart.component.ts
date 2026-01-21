import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

import { Chart, ChartType } from 'chart.js/auto';
import { GestionApiService } from 'src/app/services/gestionapi';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.scss'],
  standalone: false
})
export class PieChartComponent  implements OnInit {

  @Input() nameTab: string = "";

  @Input() datosCategorias: number[] = [];
  @Input() nombresCategorias: string[] = [];

  // Atributo que almacena los datos del chart
  public chart: any;

  constructor(private elemRef: ElementRef, private renderer: Renderer2, private gestionApi: GestionApiService) { }

  ngOnInit(): void {
    console.log("Ejecuta pie-chart")
    this.inicializarChart();

    //Nos suscribimos al observable de tipo BehaviorSubject y cuando este emita un valor, recibiremos una notificación con el nuevo valor.
    this.gestionApi.datos$.subscribe((datos) => {
      if (datos != undefined) {
        //Cuando recibimos un valor actualizamos los arrays de nombre y valor de categorias, para guardar el nombre y su valor en las mismas posiciones del array.
        this.nombresCategorias.push(datos.categoria);
        this.datosCategorias.push(datos.totalResults);
        //Actualizamos el chart con los nuevos valores cada vez que recibimos un valor.
        this.chart.update();
      }
    });
  }

  private inicializarChart(){

    const data = {
      labels: [
        'Red',
        'Green',
        'Yellow',
        'Grey',
        'Blue'
      ],
      datasets: [ {
        label: 'My First Dataset',
        data: [11, 16, 7, 3, 14],
        backgroundColor: [
          'rgb(255, 99, 132)',
          'rgb(75, 192, 192)',
          'rgb(255, 205, 86)',
          'rgb(201, 203, 207)',
          'rgb(54, 162, 235)'
        ]
      } ]
    };

      //Crear el elemento div
    const div = this.renderer.createElement('div');
    // Establecer las propiedad del div que se necesiten
    this.renderer.setStyle(div, 'width', '100%');
    this.renderer.setStyle(div, 'height', '100%');
    this.renderer.setStyle(div, 'margin', 'auto');
    this.renderer.setStyle(div, 'text-align', 'center');

    // Añadir el atributo id al div
    this.renderer.setAttribute(div, 'id', 'container'+this.nameTab+'BarChart');

    // Crear el elemento canvas
    const canvas = this.renderer.createElement('canvas');
    //Añadir atributo id al canvas
    this.renderer.setAttribute(canvas, 'id', this.nameTab+'BarChart');

    // Agregar el canvas al div
    this.renderer.appendChild(div, canvas);
    // Agregar el div al elemento actual del componente
    this.renderer.appendChild(this.elemRef.nativeElement, div);

     // Creamos la gráfica
    this.chart = new Chart(canvas, {
      type: 'pie' as ChartType, // tipo de la gráfica
      data: data, // datos
    });
  }
}
