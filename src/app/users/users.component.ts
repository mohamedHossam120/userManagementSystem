import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { UsersService } from './services/users.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users:any;
  constructor(private userservice:UsersService){}
  ngOnInit(): void {
    this.userservice.getUsers().subscribe({
      next:(res)=>{
      this.users=res.users
      console.log(this.users);
      },
      error:(err)=>{
        console.log('error');
      },
      complete:()=>{
        console.log('complete');
      }
    })
    
  }
  deleteUser(id:number){
    this.userservice.deleteUser(id).subscribe({
      next:(res)=>{
        console.log('delete done !')
      },
      error:(res)=>{
        console.log("err");
      },
      complete:()=>{
        console.log("complete");
      }
    })
  }
}
