import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { environment } from "../../environments/environment.development";

@Injectable()
export class ServicePlantilla{
    constructor(private _http:HttpClient){}

    getFunciones():Observable<any>{//ES UN GET FUNCTION
        let apiurl=environment.urlApiPlantilla;
        let request="api/plantilla/funciones";
        return this._http.get(apiurl+request);
    }
    getPlantillaFunction(funcion:string):Observable<any>{
        let apiurl=environment.urlApiPlantilla;
        let request="api/plantilla/plantillafuncion/"+ funcion;
        return this._http.get(apiurl+request);
    }

}