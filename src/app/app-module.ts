import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { PersonasapiComponent } from './components/personasapi.component/personasapi.component';
//INYECTAMOS SERVICIOS
import { ServicePersonas } from './services/service.personas';
import { PersonasstandaloneComponent } from './components/personasstandalone.component/personasstandalone.component';
import { CocheComponent } from './components/coche.component/coche.component';
import { ServiceCoches } from './services/service.coches';
import { MenuComponent } from './components/menu-component/menu-component';
import { PlantillaComponent } from './components/plantilla-component/plantilla-component';
import { ServicePlantilla } from './services/service.plantilla';
import { FormsModule } from '@angular/forms';
import { PlantillaMultipleComponent } from './components/plantilla-multiple.component/plantilla-multiple.component';
@NgModule({
  declarations: [
    App,
    PersonasapiComponent,
    CocheComponent,
    MenuComponent,
    PlantillaComponent,
    PlantillaMultipleComponent,
  ],
  imports: [
    FormsModule,//IMPORTAMOS PARA FORMULARIOS
    BrowserModule,
    AppRoutingModule,
    PersonasstandaloneComponent,//SE IMPORTA EL STANDALONE AQUÍ
  ],
  providers: [//añadimos nuestro nuevo provedor para los servicios provideHttpClient()
    provideBrowserGlobalErrorListeners(),provideHttpClient(),ServicePersonas,ServiceCoches,ServicePlantilla
  ],
  bootstrap: [App]
})
export class AppModule { }
