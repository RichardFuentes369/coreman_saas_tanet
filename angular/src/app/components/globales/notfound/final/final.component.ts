import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { _PAGE_FINAL_PROFILE } from '@const/app.const';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-globales-final-not-found',
  standalone: true,
  imports: [
    RouterLink,
    TranslateModule
  ],
  templateUrl: './final.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './final.component.scss',
})
export class FinalNotFoundComponent {
  constructor(
  ) {}

  public _PAGE_FINAL_PROFILE = _PAGE_FINAL_PROFILE
}
