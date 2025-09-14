import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _HttpClient: HttpClient) { }

  getUsers(): Observable<any> {
    return this._HttpClient.get('users');
  }
  addUser(data: FormGroup): Observable<any> {
    return this._HttpClient.post('users/add', data);
  }
  getUserById(id: number): Observable<any> {
    return this._HttpClient.get(`users/${id}`);
  }
  editUser(id: number, data: FormGroup): Observable<any> {
    return this._HttpClient.put(`users/${id}`, data);
  }
  deleteUser(id: number): Observable<any> {
    return this._HttpClient.delete(`users/${id}`);
  }
  getProfile() {
    return this._HttpClient.get('user/me');
  }
}
