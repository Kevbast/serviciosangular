import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { PersonasapiComponent } from './components/personasapi.component/personasapi.component';
//INYECTAMOS SERVICIOS
import { ServicePersonas } from './services/service.personas';
import { PersonasstandaloneComponent } from './components/personasstandalone.component/personasstandalone.component';
@NgModule({
  declarations: [
    App,
    PersonasapiComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    PersonasstandaloneComponent//SE IMPORTA EL STANDALONE AQUÍ
  ],
  providers: [//añadimos nuestro nuevo provedor para los servicios provideHttpClient()
    provideBrowserGlobalErrorListeners(),provideHttpClient(),ServicePersonas
  ],
  bootstrap: [App]
})
export class AppModule { }
