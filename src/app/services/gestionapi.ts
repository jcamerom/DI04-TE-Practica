import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { RespuestaNoticias } from '../interfaces/mis-interfaces';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root',
})
export class GestionApiService {

  apikey: string = environment.apikey;
  apiurl: string = "https://newsapi.org/v2/top-headlines?country=us&category="

  public readonly categorias: string[] = [
    "business",
    "entertainment",
    "general",
    "technology",
    "health",
    "science",
    "sports"
  ];

  //Hacemos uso de BehaviorSubject tipo json (categoria y totalResults o undefined).
  //BehaviorSubject es un tipo especial de Observable que siempre tiene un valor actual y emite ese valor inmediatamente a los nuevos suscriptores.
  // En este caso, emite objetos de tipo "{ categoria: string; totalResults: number } | undefined"
  private datosEntregados: BehaviorSubject<{ categoria: string; totalResults: number } | undefined> = new BehaviorSubject<{ categoria: string; totalResults: number }|undefined>(undefined);

  //Creamos el observable datos$ para gestionar los cambios que vienen desde la api.
  public datos$: Observable<{ categoria: string; totalResults: number } | undefined> = this.datosEntregados.asObservable();


  constructor (private servidorRest: HttpClient) {}


  // Donde realizamos la carga de datos
  public consultaGetAPI(categoria: string) {
    // 1. Preparar la llamada a la API
    const urlLlamada = this.apiurl + categoria + "&apikey" + this.apikey;

    // Al llamar sólo se puede manejar como Obsersable
    let respuestaREST: Observable<RespuestaNoticias> = this.servidorRest.get<RespuestaNoticias>(urlLlamada);
    console.log("Respuesta del servicio: " + respuestaREST);

    // 2. Suscripción a cambios y guardado de datos en el BehaviorSubject
    respuestaREST.subscribe( data => {

        // Si no ha habido errores, guarda los datos de la respuestaREST
        if (data && data.totalResults !== undefined) {

          //Mediante datosEntregados.next, avisamos a todos los suscriptores (en este caso datos$) de que hemos recibido un nuevo valor.
          this.datosEntregados.next({ categoria: categoria, totalResults: data.totalResults });

        } else {
          console.error('La propiedad totalResults no está definida en la respuesta:', data);
        }
      }
    )

  }

}
