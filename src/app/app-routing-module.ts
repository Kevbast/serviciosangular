import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonasapiComponent } from './components/personasapi.component/personasapi.component';
import { CocheComponent } from './components/coche.component/coche.component';
import { PlantillaComponent } from './components/plantilla-component/plantilla-component';

const routes: Routes = [
   {path:"",component:PersonasapiComponent},
   {path:"coches",component:CocheComponent},
   {path:"plantilla",component:PlantillaComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
