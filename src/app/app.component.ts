import { Component } from '@angular/core';
import { DesktopComponent } from './components/desktop/desktop.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DesktopComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = '杨德秋 | Yang Deqiu - Ubuntu Portfolio';
}
