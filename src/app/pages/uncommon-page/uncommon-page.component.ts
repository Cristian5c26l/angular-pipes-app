import { Component, signal } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Cristian',
  gender: 'male',
  age: 27,
  address: 'Mexico',
}

const client2 = {
  name: 'Abril',
  gender: 'female',
  age: 22,
  address: 'Mexico',
}

@Component({
  selector: 'app-uncommon-page',
  templateUrl: './uncommon-page.component.html',
  imports: [CardComponent, I18nSelectPipe, I18nPluralPipe, SlicePipe, JsonPipe, UpperCasePipe, KeyValuePipe, TitleCasePipe, AsyncPipe]
})

export default class UncommonPageComponent {
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  }

  clients = signal([
    'Maria',
    'Pedro',
    'Daniela',
    'Jorge',
    'Sarahi',
    'Juan',
    'Arturo',
    'Isaac',
    'Paulina',
  ]);

  clientsMap = {
    '=0': 'no hay ningún cliente esperando',// "=0" se entiende que es el parametro "=" concatenado con el valor clients().length, que recibe i18nPlural al hacer {{clients().length | i18nPlural:clientsMap}}.
    '=1': 'hay 1 cliente esperando',
    '=2': 'hay 2 clientes esperando',
    other: 'están # clientes esperando',// "#" es el valor que se le pasa como parametro al pipe i18nPluralPipe. El segundo argumento que se le pasa es precisamente este clientsMap. Esto se ve en {{clients().length | i18nPlural:clientsMap}}
  }

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return;
    }

    this.client.set(client1);
  }


  deleteClient() {
    this.clients.update(previousClients => previousClients.slice(1));
  }

  //KeyValuePipe
  profile = {
    name: 'Cristian',
    age: 27,
    address: 'Mexico',
  }

  // Async Pipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      // reject('Error ocurrido en la data');
      resolve('Data encontrada en la promesa');
      console.log('Promesa finalizada');
    }, 1500);
  });

  myObservableTimer = interval(2000).pipe(
    map(value => value + 1),
    tap(value => console.log('tap', value)),
  );

}
