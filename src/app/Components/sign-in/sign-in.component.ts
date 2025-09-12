import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoginService } from 'src/services/login.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  constructor(private _logService: LoginService, private toastr: ToastrService, private route: Router) {
  }

  errMessage: string = "";
  loginForm = new FormGroup({
    username: new FormControl(null, [
      Validators.required,
      //   Validators.minLength(10),
      //   Validators.maxLength(30)
    ]),
    password: new FormControl(null, [
      Validators.required,
      //  Validators.pattern('^(?!.*\s)[A-Z][A-Za-z0-9]{7,15}$'),
    ])
  })
  onLogin(data: FormGroup) {
    this._logService.login(data.value).subscribe({
      next: (res) => {
        localStorage.setItem('userToken', res.accessToken);
        localStorage.setItem('userName',`${res.firstName} ${res.lastName}`);
        localStorage.setItem('userImage', res.image);
      },
      error: (err) => {
        this.errMessage = err.error.message;
      },
      complete: () => {
        this.toastr.success('Hello World!', 'Toastr fun!');
        this.route.navigate(['/dashboard']);
      }
    });
  }
}
