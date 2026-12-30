import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router'

import { swalert } from '@function/System'
import { LoginServiceService } from './service/login-service.service'

import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { LoadingComponent } from '../loading/loading.component';
import { STORAGE_KEY_TOKEN_ADMIN, STORAGE_KEY_TOKEN_FINAL } from '@const/app.const';
import { TokenStore } from '@core/token.store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-globales-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    LoadingComponent
],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  constructor(
    private router: Router,
    private loginService :LoginServiceService,
    private tokenStore: TokenStore
  ) { }

  isPending = false;
  isLoginAdmin = false
  urlPeticion = ''
  typefield = 'password'

  model = {
    email: '',
    password: ''
  }

  ngOnInit() {
    this.urlPeticion = this.router.url
    this.isLoginAdmin = this.urlPeticion.split('/').find(e => e == 'admin') ? true : false
  }

  cambiarModoLogin(esAdmin: boolean) {
    if (this.isLoginAdmin === esAdmin) {
      return; 
    }

    this.isLoginAdmin = esAdmin;
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.model.email = '';
    this.model.password = '';
    this.typefield = 'password';
  }

  showPassword(){
    this.typefield = (this.typefield === "password") ? "text" : "password"
  }

  async ingresar(){
    this.isPending = true;
    let rol = this.isLoginAdmin == true ? 0 : 1
    let data = {
      'email': this.model.email,
      'pass': this.model.password,
      'rol': rol
    }

    await this.loginService.login(data)
    .then(response=>{
      if(rol == 0){
        this.isPending = false;
        this.tokenStore.set(response.data.access_token, 'admin');
        this.router.navigate(['/admin/mod']);
      }else{
        this.isPending = false;
        this.tokenStore.set(response.data.access_token, 'final');
        this.router.navigate(['/final']);
      }
    }).catch(err =>{
      this.isPending = false;
      swalert(err.response.data.message, err.response.data.error, 'error')
    })
  }

  async nuevoRegistro(){
    
  }

  async cambioPassword(){
    
  }
}
