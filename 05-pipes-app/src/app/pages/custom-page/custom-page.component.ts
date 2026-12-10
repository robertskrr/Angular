import { Component, signal } from '@angular/core';
import { ToggleCasePipe } from '../../pipes/toggle-case.pipe';
import { heroes } from '../../data/heroes.data';

@Component({
  selector: 'app-custom-page',
  imports: [ToggleCasePipe],
  templateUrl: './custom-page.component.html',
})
export default class CustomPageComponent {
  name = signal('Robert Esquerre');

  upperCase = signal(true);

  changeToggleCase() {
    this.upperCase.set(!this.upperCase());
  }

  heroes = signal(heroes);
}
