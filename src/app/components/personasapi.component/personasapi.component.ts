import { Component,OnInit } from '@angular/core';
import { ServicePersonas } from '../../services/service.personas';
import { Persona } from '../../models/persona';

@Component({
  selector: 'app-personasapi',
  standalone: false,
  templateUrl: './personasapi.component.html',
  styleUrl: './personasapi.component.css',
})
export class PersonasapiComponent implements OnInit {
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
