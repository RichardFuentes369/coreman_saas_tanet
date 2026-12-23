import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-index-component-manuals',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './manuals.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './manuals.component.scss',
})
export class ManualsComponent {

}
