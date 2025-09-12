import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from './users.component';
import { AddEditUsersComponent } from './components/add-edit-users/add-edit-users.component';
import { ProfileComponent } from './components/profile/profile.component';

const routes: Routes = [

  { path: '', component: UsersComponent },
  { path: 'add-user', component: AddEditUsersComponent },
  { path: 'edit/:id', component: AddEditUsersComponent },
  { path: 'profile', component:ProfileComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule {
}

