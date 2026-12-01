import { Component } from '@angular/core';

@Component({
  selector: 'app-workday',
  standalone: true,
  template: `
    <iframe
      src="apps/workday-switch.html"
      title="打工人的一天 · Workday Switch"
      frameborder="0"
      class="w-full h-full border-none bg-[#f4efe6] block"
    ></iframe>
  `
})
export class WorkdayComponent {}
