import { Component } from '@angular/core';

@Component({
  selector: 'app-loading',
  template: `
    <p>Retrieving data ...</p>
    <div class="progress" role="progressbar" aria-label="Loading">
      <div class="progress-bar progress-bar-striped progress-bar-animated w-100"></div>
    </div>
  `,
})
export class Loading {}
