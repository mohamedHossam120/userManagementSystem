import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing.module';
import { UsersComponent } from './users.component';
import { AddEditUsersComponent } from './components/add-edit-users/add-edit-users.component';
import { DeleteComponent } from './components/delete/delete.component';
import { AddUserComponent } from './components/add-user/add-user.component';
import { ProfileComponent } from './components/profile/profile.component';


@NgModule({
  declarations: [
    UsersComponent,
    AddEditUsersComponent,
    DeleteComponent,
    AddUserComponent,
    ProfileComponent
  ],
  imports: [
    CommonModule,
    UsersRoutingModule
  ]
})
export class UsersModule { }
