import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user:any;
  constructor(private usersService:UsersService){}
  ngOnInit(): void {
    this.usersService.getProfile().subscribe({
      next:(res)=>{
        this.user=res;
      }
    })
  }

}
