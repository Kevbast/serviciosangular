import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Plantilla } from '../../models/plantilla';
import { ServicePlantilla } from '../../services/service.plantilla';

@Component({
  selector: 'app-plantilla-component',
  standalone: false,
  templateUrl: './plantilla-component.html',
  styleUrl: './plantilla-component.css',
})
export class PlantillaComponent implements OnInit{
  public funciones!:Array<String>;//vemos como el tipado está restringido,si cambiamos a number ya nos daría error
  @ViewChild("selectfunction") selectfunction!:ElementRef
  public plantillas!:Array<Plantilla>;

  constructor(private _service:ServicePlantilla){}

  ngOnInit(): void {
    this._service.getFunciones().subscribe(response=>{
      console.log("Leyendo: "+ response);
      this.funciones=response
    })
  }

  verPlantilla():void{
    let funcion= this.selectfunction.nativeElement.value;

    // this._service.getPlantillaFunction(funcion).subscribe(response=>{
    //   this.plantillas=response;
    // })

    //VEMOS LA FUNCIÓN CON FETCH
    this._service.getPlantillaFunctionFetch(funcion).then(response=>{
      this.plantillas=response;
    })

  }


}
