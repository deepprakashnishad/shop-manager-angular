import { NgModule,NO_ERRORS_SCHEMA } from '@angular/core';
import {AuthRoutingModule} from './auth-routing/auth-routing.module';
import {SharedModule} from '../shared/shared.module';
import { LoginComponent } from './login/login.component';
import { RoleComponent } from './role/role.component';
import { PermissionComponent } from './permission/permission.component';

@NgModule({
  declarations: [LoginComponent, RoleComponent, PermissionComponent],
  imports: [
    SharedModule,
    AuthRoutingModule
  ],
  exports: [LoginComponent],
  schemas:[NO_ERRORS_SCHEMA]
})
export class AuthenticationModule { }
