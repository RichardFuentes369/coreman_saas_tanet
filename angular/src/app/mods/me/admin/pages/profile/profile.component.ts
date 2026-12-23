import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { STORAGE_KEY_ADMIN_AUTH, STORAGE_KEY_TOKEN_ADMIN } from '@const/app.const';
import { AuthService } from '@guard/service/auth.service';
import { TranslateModule } from '@ngx-translate/core';
import { PermisosService } from '@service/globales/permisos/permisos.service';

@Component({
  selector: 'app-pages-profile',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './profile.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './profile.component.scss',
})
export class MeAdminPageProfileComponent {

  constructor(
    private router: Router,
    private userService: AuthService,
    private permisosService :PermisosService
  ) { }

  async ngOnInit() {

    for (const key in localStorage) {
      if (key != STORAGE_KEY_TOKEN_ADMIN) {
        delete localStorage[key];
      }
    }

    const userData = await this.userService.getUser(STORAGE_KEY_ADMIN_AUTH)
    const response = await this.permisosService.permisos(userData.data.id, '')
  }

}
