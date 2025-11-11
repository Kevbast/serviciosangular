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
  public plantillas!:Array<Plantilla>;
  public funciones!:Array<String>;
  @ViewChild("selectfunction") selectfunction!:ElementRef
  constructor(private _service:ServicePlantilla){}

  ngOnInit(): void {
    this._service.getFunciones().subscribe(response=>{
      console.log("Leyendo: "+ response);
      this.funciones=response
    })
  }

  verPlantilla():void{
    let funcion= this.selectfunction.nativeElement.value;

    this._service.getPlantillaFunction(funcion).subscribe(response=>{
      this.plantillas=response;
    })

  }


}
