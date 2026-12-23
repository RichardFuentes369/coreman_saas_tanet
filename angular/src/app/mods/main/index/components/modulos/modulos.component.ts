import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-index-component-modulos',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './modulos.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modulos.component.scss',
})
export class ModulosComponent {

}
