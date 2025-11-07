import { Injectable } from "@angular/core";
import { Persona } from "../models/persona";
import { HttpClient } from "@angular/common/http";//necesitamos esta librería
import { Observable } from "rxjs";
//usamos global
import Global from "../Global";
import { environment } from "../../environments/environment.development";

@Injectable()
export class ServicePersonas{

    //PARA PODER REALIZAR PETICIONES NECESITAMOS EL OBJETO
    //httpCLient.
    //Dicho objeto debemos inyectarlo en las clases que utilicemos apis
    constructor(private _http:HttpClient){

    }

    //SI VAMOS A DEVOLVER LA PETICION,EL OBJETO A DEVOLVER ES UN Observable<any> PARA PODER SUSCRIBIRNOS
    getPersonas():Observable<any>{
        let urlApi=Global.urlApiPersonas;
        let request="api/personas";
        return this._http.get(urlApi+request);//devuelvo la petición directamente
    }

    getPersonasPromise():Promise<any>{//Como en vue,más o menos parecido
        let urlApi=environment.urlApiPersonas;
        let request="api/personas";
        let promise = new Promise((resolve)=>{
            this._http.get(urlApi+request).subscribe(response=>{
                resolve(response)
            })
        })
        return promise;

    }

}