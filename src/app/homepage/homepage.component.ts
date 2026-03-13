import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
})
export class HomepageComponent implements OnInit {
  user: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get('http://localhost:8080/api/userinfo', { withCredentials: true })
      .subscribe((user: any) => {
        localStorage.setItem('user', JSON.stringify(user));
        this.user = user;
      });
  }
}
