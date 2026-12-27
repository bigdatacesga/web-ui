import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface StatData {
  link: string;
  comments: string;
  colour: string;
  icon: string;
  number: number | string;
}

/** Coloured tile showing a figure and a link to the related view. */
@Component({
  selector: 'app-stat',
  imports: [RouterLink],
  host: { class: 'col-lg-4 col-md-6' },
  template: `
    @let stat = statData();
    <div class="tile" [class]="'tile-' + stat.colour">
      <div class="tile-heading d-flex justify-content-between">
        <i class="fa-solid fa-5x" [class]="'fa-' + stat.icon"></i>
        <div class="text-end">
          <div>{{ stat.comments }}</div>
          <div class="huge">{{ stat.number }}</div>
        </div>
      </div>
      <a class="tile-footer" [routerLink]="stat.link">
        <span>View Details</span>
        <i class="fa-solid fa-circle-arrow-right"></i>
      </a>
    </div>
  `,
})
export class Stat {
  readonly statData = input.required<StatData>();
}
