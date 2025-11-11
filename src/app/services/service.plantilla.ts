import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { environment } from "../../environments/environment.development";
import { Plantilla } from "../models/plantilla";

@Injectable()
export class ServicePlantilla{
    constructor(private _http:HttpClient){}

    getFunciones():Observable<Array<string>>{//ES UN GET FUNCTION
        let apiurl=environment.urlApiPlantilla;
        let request="api/plantilla/funciones";
        //dentro de httpget podemos indicar el tipo de objeto a devolver,como el fetch con sus restricciones
        //mediante diamonds  <t>(url)
        return this._http.get<Array<string>>(apiurl+request);
    }
    getPlantillaFunction(funcion:string):Observable<any>{
        let apiurl=environment.urlApiPlantilla;
        let request="api/plantilla/plantillafuncion/"+ funcion;
        return this._http.get(apiurl+request);
    }
    //OPCIÓN CON FETCH()
    getPlantillaFunctionFetch(funcion:string):Promise<Array<Plantilla>>{
        let apiurl=environment.urlApiPlantilla;
        let request="api/plantilla/plantillafuncion/"+ funcion;
        const plantilla=fetch(apiurl+request).then(response=>response.json());
        return plantilla;
    }

    //PARA EL MÚLTIPLE NECESITAMOS UN MÉTODO QUE RECOJA LAS FUNCIONES
    getPlantillaFunciones(funciones:Array<string>):Observable<Array<Plantilla>>{
        let datos="";
        for(var funcion of funciones){
            datos+="funcion="+funcion+"&";
        }
        //ELIMINAMOS EL ÚLTINO CARACTER
        datos=datos.substring(0,datos.length-1);

        let apiurl=environment.urlApiPlantilla;
        let request="api/plantilla/plantillafunciones?"+ datos;
        
        return this._http.get<Array<Plantilla>>(apiurl+request);
    }


}