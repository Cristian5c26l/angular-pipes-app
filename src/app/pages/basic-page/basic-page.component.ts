import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-basic-page',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.component.html'
})

export default class BasicPageComponent {

  localeService = inject(LocaleService);
  //currentLocale = this.localeService.getLocale;
  currentLocale = signal(inject(LOCALE_ID));// se prefiere obtener desde el servicio el valor de currentLocale

  nameLower = signal('cristian');
  nameUpper = signal('CRISTIAN');
  fullName = signal('cRIsTiAN hErNAnDeZ');

  customDate = signal(new Date());

  tickingDateEffect = effect((onCleanup) => {// efecto establecido a este componente una vez se renderiza este componente
    const interval = setInterval(() => {
      this.customDate.set(new Date());
      console.log('tick');
    }, 1000);

    onCleanup(() => {// ejecutar este callback cuando se destruya este componente
      clearInterval(interval);
    });
  });
}
