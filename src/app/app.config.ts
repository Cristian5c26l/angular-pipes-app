import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import localeFr from '@angular/common/locales/fr';
import { LocaleService } from './services/locale.service';

registerLocaleData(localeEs, 'es');
registerLocaleData(localeFr, 'fr');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    {
      provide: LOCALE_ID,
      // useValue: 'fr',// establecer el valor del idioma (LOCALE_ID) de la aplicacion (manera directa)
      deps: [LocaleService],// manera de inyectar el servicio LocalService en este nivel o archivo, que esta fuera de la raiz de la aplicacion (app.component.ts)
      useFactory: (localeService: LocaleService) => localeService.getLocale,// establecer el valor del idioma (LOCALE_ID) de la aplicacion (a traves de un servicio de forma dinamica (debe recargarse el navegador web para que funcione))
    }
  ]
};
