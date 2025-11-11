import { Component, OnInit } from '@angular/core';
import { ServiceCoches } from '../../services/service.coches';
import { Coche } from '../../models/coche';
@Component({
  selector: 'app-coche',
  standalone: false,
  templateUrl: './coche.component.html',
  styleUrl: './coche.component.css',
})
export class CocheComponent implements OnInit {
public coches!:Array<Coche>;

constructor(private _service:ServiceCoches){}

ngOnInit(): void {
  this._service.getCoches().subscribe(response=>{
    console.log("Leyendo: "+ response);
    this.coches=response;
  })
  /* 
  this._service.getCochesPromise().then(response=>{
  this.coches=response;
  })
  */
 
  // this._service.getCochesArray().then(response=>{
  //   this.coches=response
  // })
}

}
