import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  constructor(private _httpClient: HttpClient) { }
  login(data: FormGroup): Observable<any> {
    return this._httpClient.post('auth/login', data)
  }

}
