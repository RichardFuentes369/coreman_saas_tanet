import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AuthService } from '@guard/service/auth.service';
import { ModulosService } from '@mod/modules/admin/service/modulos.service';
import { PermisosService } from '@service/globales/permisos/permisos.service';
import { ActivatedRoute, Router } from '@angular/router';

import { swalert } from '@function/System'
import { _PAGE_BACK_PERMISSION_LIST_USERS, _PAGE_WITHOUT_PERMISSION_ADMIN, STORAGE_KEY_ADMIN_AUTH } from '@const/app.const';
import { PrincipalService } from '../../service/principal.service';
import { CommonModule } from '@angular/common';
import { MOD_USER_PAGE_ADMIN } from '@mod/users/const/users.const';

@Component({
  selector: 'app-asignar-permisos',
  standalone: true,
  imports: [
    TranslateModule,
    CommonModule
  ],
  templateUrl: './asignar-permisos.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './asignar-permisos.component.scss'
})
export class AsignarPermisosComponent implements OnInit{

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private userService :AuthService,
    private permisosService :PermisosService,
    private principalService :PrincipalService,
  ) { }

  ModuloModulos = 18
  ModuloBodega = 64

  title: any = {}
  permisos: any[] = []

  mostratTodo: boolean = false

  get posicionMenu(): string | null {
    return localStorage.getItem('positionMenu');
  }

  async ngOnInit() {
    const userData = await this.userService.getUser(STORAGE_KEY_ADMIN_AUTH);

    const permiso_modulo = await this.permisosService.permisoPage(0,'usuarios',userData.data.id)
    const permiso_submodulo = await this.permisosService.permisoPage(1,'administradores',userData.data.id)
    const permiso_vista = await this.permisosService.permisoPage(2,'asignar_permisos',userData.data.id)

    if (permiso_modulo.data === "" || permiso_submodulo.data === "" || permiso_vista.data === "") {
      this.router.navigate([_PAGE_WITHOUT_PERMISSION_ADMIN]);
    } 

    if(!this.route.snapshot.queryParamMap.get('id_user')){
      this.router.navigate([MOD_USER_PAGE_ADMIN]);
    }
    
    let userId = this.route.snapshot.queryParams['id_user']

    const datUser = await this.principalService.getDataUser(userId)
    if(datUser.data == ''){
      this.router.navigate([_PAGE_BACK_PERMISSION_LIST_USERS]);
    }
    const { firstName, lastName } = datUser.data || { firstName: 'xxxx', lastName: 'yyyy' }
    this.title = { user_name: `${firstName} ${lastName}` }

    const modulo = await this.permisosService.listaPermisos(+userId)
    this.permisos = modulo.data
  }

  async asignarPermiso(item: any){
    let userId = this.route.snapshot.queryParams['id_user']

    let opcion = ''
    if(item.asignado == null || item.asignado == '0'){
      item.asignado = '1'
      opcion = '0'
    }else{
      item.asignado = '0'
      opcion = '1'
    }

    await this.permisosService.asignarPermiso(item.mpm_id, item.mpm_modulo_padre_id, opcion, userId)
    .then(response=>{
      swalert(response.data.title, response.data.message, 'success')
    }).catch(err =>{
      swalert(err.response.data.title, err.response.data.error, 'error')
    })
  }

  formatTooltip(text: string): string {
    return text ? text.trim().replace(/\s+/g, '\n') : '';
  }

  mostrarCards = true;
  isAnimationDone = false;

  toggleCards() {
    this.mostrarCards = !this.mostrarCards;
    if (!this.mostrarCards) {
      this.isAnimationDone = true;
    } else {
      this.isAnimationDone = false;
    }
  }

  toggleCollapse(nombrePermiso: string, isToggle: boolean) {
    const response  = this.permisos.find((e: any) => e.mpm_permiso == nombrePermiso)
    response.mpm_toogle = !isToggle
  }

  toggleAllCollapse(){
    for (const elm of this.permisos) {
      elm.mpm_toogle = !this.mostratTodo
    }
    this.mostratTodo = !this.mostratTodo
  }

}
