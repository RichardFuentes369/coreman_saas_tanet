import { Router } from '@angular/router'
import { Component, OnInit, Pipe, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '@guard/service/auth.service';
import { PermisosService } from '@service/globales/permisos/permisos.service';

import { TranslateModule } from '@ngx-translate/core';
import { STORAGE_KEY_ADMIN_AUTH, STORAGE_KEY_TOKEN_ADMIN, STORAGE_KEY_THEME, STORAGE_KEY_POSITION_MENU } from '@const/app.const';
import {
  ADMIN_PAGE_MENU_PERSMISSION_USERS,
  ADMIN_PAGE_MENU_PERSMISSION_MODULES,
  LAYOUT_ADMIN_PAGE_USERS,
  LAYOUT_ADMIN_PAGE_MODULES,
  LAYOUT_ADMIN_PAGE_SYSTEM,
  ADMIN_PAGE_MENU_PERSMISSION_CONFIGURABLE,
  ADMIN_PAGE_MENU_PERSMISSION_CUSTOM,
  LAYOUT_ADMIN_PAGE_CUSTOM,
} from '@mod/main/const/main.const';

@Component({
  selector: 'app-mod-menu-admin',
  standalone: true,
  imports: [
    RouterLink,
    TranslateModule
  ],
  templateUrl: './menu.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './menu.component.scss'
})
export class MenuAdminComponent implements OnInit {

  constructor(
    private router: Router,
    private userService: AuthService,
    private permisosService: PermisosService
  ) { }

  public ADMIN_PAGE_MENU_PERSMISSION_USERS = ADMIN_PAGE_MENU_PERSMISSION_USERS
  public ADMIN_PAGE_MENU_PERSMISSION_MODULES = ADMIN_PAGE_MENU_PERSMISSION_MODULES
  public ADMIN_PAGE_MENU_PERSMISSION_CONFIGURABLE = ADMIN_PAGE_MENU_PERSMISSION_CONFIGURABLE
  public ADMIN_PAGE_MENU_PERSMISSION_CUSTOM = ADMIN_PAGE_MENU_PERSMISSION_CUSTOM
  public LAYOUT_ADMIN_PAGE_USERS = LAYOUT_ADMIN_PAGE_USERS
  public LAYOUT_ADMIN_PAGE_MODULES = LAYOUT_ADMIN_PAGE_MODULES
  public LAYOUT_ADMIN_PAGE_SYSTEM = LAYOUT_ADMIN_PAGE_SYSTEM
  public LAYOUT_ADMIN_PAGE_CUSTOM = LAYOUT_ADMIN_PAGE_CUSTOM

  menu: any[] = []

  imgUsers = 'assets/images/img_users.png'
  imgCatalog = 'assets/images/img_catalog.png'
  imgWarehouse = 'assets/images/img_warehouse.png'
  imgLoss = 'assets/images/img_averiado.png'
  imgSale = 'assets/images/img_sale_return.png'
  imgAlert = 'assets/images/img_alert.png'
  imgCustom = 'assets/images/img_custom.png'
  imgVars = 'assets/images/img_vars.png'
  imgModules = 'assets/images/img_modules.png'

  get posicionMenu(): string | null {
    return localStorage.getItem('positionMenu');
  }

  async ngOnInit() {

    for (const key in localStorage) {
      if (key != STORAGE_KEY_TOKEN_ADMIN && key != STORAGE_KEY_THEME && key != STORAGE_KEY_POSITION_MENU) {
        delete localStorage[key];
      }
    }

    const userData = await this.userService.getUser(STORAGE_KEY_ADMIN_AUTH)
    const response = await this.permisosService.permisos(userData.data.id, '')
    this.menu = response.data
  }

  tienePermiso(nombre: string): boolean {
    return this.menu.some((permiso) => permiso.permiso_permiso === nombre);
  }

}
