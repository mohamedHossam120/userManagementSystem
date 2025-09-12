import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  userName: string = '';
  userImage: string = '';
  constructor() { }
  ngOnInit(): void {
    this.userName = localStorage.getItem('userName')!;
    this.userImage = localStorage.getItem('userImage')!;
  }

}
