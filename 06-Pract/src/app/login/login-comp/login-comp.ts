import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login-comp',
  styleUrl: './login-comp.css',
  templateUrl: './login-comp.html',
})
export class LoginComp {


  username='';
  password='';

  onSubmit(){
    console.log(this.username);
    console.log(this.password);
    
    
  }



}
