import { Component, OnInit } from '@angular/core';
import { Persona } from '../../models/persona';
import { ServicePersonas } from '../../services/service.personas';
@Component({
  selector: 'app-personasstandalone',
  standalone: true,
  templateUrl: './personasstandalone.component.html',
  styleUrl: './personasstandalone.component.css',
  //si queremos usar*ngFor hbría que importarlo imports:[ngIF,ngFor]

  //se pone el provider
  //hay que declararlo puesto que es standalone true,y aunque esté en model,pues no lo pilla
  providers:[ServicePersonas]
})
export class PersonasstandaloneComponent implements OnInit {
public personas!:Array<Persona>//las personas la recibo a partir del service

constructor(private _service:ServicePersonas){}
ngOnInit(): void {
  // this._service.getPersonas().subscribe(response=>{
  //   console.log("Leyendo: "+ response);
  //   this.personas=response;
  //   console.log(this.personas);
  // })

  this._service.getPersonasPromise().then(response=>{
      console.log("Leyendo: "+ response);
      this.personas=response;
      console.log(this.personas);
  })

}

}
