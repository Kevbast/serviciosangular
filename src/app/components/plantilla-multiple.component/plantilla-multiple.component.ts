import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Plantilla } from '../../models/plantilla';
import { ServicePlantilla } from '../../services/service.plantilla';

@Component({
  selector: 'app-plantilla-multiple',
  standalone: false,
  templateUrl: './plantilla-multiple.component.html',
  styleUrl: './plantilla-multiple.component.css',
})
export class PlantillaMultipleComponent implements OnInit{
  public funciones!:Array<String>;//vemos como el tipado está restringido,si cambiamos a number ya nos daría error
  @ViewChild("selectfunctiones") selectfunctiones!:ElementRef//para el binding
  public funcioneselect:Array<string>;//PARA EL SELECT MÚLTIPLE
  public plantillas:Array<Plantilla>;

  constructor(private _service:ServicePlantilla){
    this.plantillas=new Array<Plantilla>();
    this.funcioneselect=new Array<string>();
  }

  ngOnInit(): void {
    this._service.getFunciones().subscribe(response=>{
      console.log("Leyendo: "+ response);
      this.funciones=response
    })
  }

  verPlantilla():void{
    let aux=new Array<string>();

    for(var option of this.selectfunctiones.nativeElement.options){
      if(option.selected==true){
        aux.push(option.value);//OPTION VALUE PARA LOS DATOS
      }
    }
    this.funcioneselect=aux;
    console.log(aux)
    this._service.getPlantillaFunciones(this.funcioneselect).subscribe(response=>{
      this.plantillas=response;
    })

  }


}
