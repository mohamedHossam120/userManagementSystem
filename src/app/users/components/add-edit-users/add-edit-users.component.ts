import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { ActivatedRoute } from '@angular/router';
ActivatedRoute
@Component({
  selector: 'app-add-edit-users',
  templateUrl: './add-edit-users.component.html',
  styleUrls: ['./add-edit-users.component.css']
})
export class AddEditUsersComponent implements OnInit {
  userId: number = 0;
  userDetails: any;
  constructor(private _userService: UsersService, private _ActivatedRoute: ActivatedRoute) { }
  ngOnInit(): void {
    this.userId = Number(this._ActivatedRoute.snapshot.params['id']);
    if (this.userId) {
      this.getUserByid(this.userId);
    }
    console.log(this.userId);
  }
  userForm = new FormGroup({
    firstName: new FormControl(null),
    lastName: new FormControl(null),
    email: new FormControl(null),
    age: new FormControl(null),
    phone: new FormControl(null),
    birthDate: new FormControl(null),
  });
  onSendDate(data: FormGroup) {
    if (this.userId) {
      this._userService.editUser(this.userId, data).subscribe({
        next: (res) => {
          console.log(res);
        }
      })
    }
    else {
      this._userService.addUser(data.value).subscribe({
        next: (res) => {
          console.log(res);
        }
      })
    }
  }
  getUserByid(id: number) {
    this._userService.getUserById(id).subscribe({
      next: (res) => {
        console.log(res);
        this.userDetails = res;
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        this.userForm.patchValue({
          firstName: this.userDetails.firstName,
          lastName: this.userDetails.lastName,
          email: this.userDetails.email,
          phone: this.userDetails.phone,
          age: this.userDetails.age,
          birthDate: this.userDetails.birthDate
        })
      }
    })
  }
  
}
