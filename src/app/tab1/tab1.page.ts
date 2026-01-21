import { Component } from '@angular/core';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  public nombreTab: string = "tab1";

  //Declaramos la estructura que queremos que tenga nuestro json, recibirá los datos desde la api
  public apiData: { categoria: string; totalResults: number }[] = [];

  constructor() {}

}
