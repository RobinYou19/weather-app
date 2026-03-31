import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tempColor',
  standalone: true
})
export class TempColorPipe implements PipeTransform {
  transform(value: number): string {
    if (value > 30) return 'red';
    if (value > 15) return 'orange';
    return 'blue';
  }
}