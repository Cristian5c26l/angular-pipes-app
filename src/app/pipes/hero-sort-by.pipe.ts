import { Pipe, PipeTransform } from '@angular/core';
import { Hero } from '../interfaces/hero.interface';

@Pipe({
  name: 'heroSortBy'
})

export class HeroSortByPipe implements PipeTransform {// A esta clase se le pueden inyectar dependencias
  transform(value: Hero[], sortBy: keyof Hero | null): Hero[] {
    if (!sortBy) return value;

    switch (sortBy) {

      case 'name':// string
        return value.sort((a, b) => a.name.localeCompare(b.name));// ordenar por nombre
      case 'canFly':// boolean
        return value.sort((a, b) => (a.canFly ? 1 : -1) - (b.canFly ? 1 : - 1));// Mas informacion en Mozilla sobre el sort de los arreglos
      case 'color':// color (que es un numero que viene de una enumeracion)
        return value.sort((a, b) => a.color - b.color);// ordenar por numero
      case 'creator':// creator (que es un numero que viene de una enumeracion)
        return value.sort((a, b) => a.creator - b.creator);
      default:
        return [];
    }
  }
}
