import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { environment } from "../../environments/environment.development";
import { Coche } from "../models/coche";

@Injectable()
export class ServiceCoches{
    constructor(private _http:HttpClient){}

    getCoches():Observable<any>{
        let apiurl= environment.urlApiCoches;
        let request="webresources/coches";
        return this._http.get(apiurl+request);
        //fetch(apiurl+request)
    }
    /*
    getCochesPromise(): Promise<any> { 
        let request = "webresources/coches"; 
        let url = environment + request; 
        let promise = new Promise((resolve) => { 
            fetch(url).then(response => { 
                resolve(response.json()); 
            }) 
        }) 
        return promise; 
    } 
    */
   getCochesArray():Promise<Array<Coche>>{
    let apiurl= environment.urlApiCoches;
    let request="webresources/coches";
    //tenemos que seguir extrayendo los datos
    //la diferencia está en la sintaxis
    const coches =fetch(apiurl+request).then(response=>response.json())
    return coches;
   }
   
}