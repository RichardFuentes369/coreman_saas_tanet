import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-index-component-informacion',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './informacion.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './informacion.component.scss',
})
export class InformacionComponent {

}
