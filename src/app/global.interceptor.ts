import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class GlobalInterceptor implements HttpInterceptor {
  baseUrl: string = 'https://dummyjson.com/';
  token=localStorage.getItem('userToken');
  constructor() { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const newRequest = request.clone({
      url: this.baseUrl+request.url,
      setHeaders:{
        'Authorization': `Bearer ${this.token}`
        
      }
    })
    return next.handle(newRequest);
  }
}
