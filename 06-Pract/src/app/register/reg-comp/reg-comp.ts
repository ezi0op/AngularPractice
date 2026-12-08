import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule,CommonModule],
  selector: 'app-reg-comp',
  styleUrl: './reg-comp.css',
  templateUrl: './reg-comp.html',
})
export class RegComp {


  registerForm=new FormGroup({
    username:new FormControl('',[
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(9)
    ]),

    email:new FormControl(
      '',[
        Validators.required,
        Validators.email
      ]),

      mobile:new FormControl('',[
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]),

      password:new FormControl('',[
        Validators.required,
        Validators.minLength(6)
      ])
      ,
      confirmPasswords:new  FormControl('',[
        Validators.required
      ])


    
  });

  onSubmit(){
    if(this.registerForm.valid){
      console.log('Form  submited');
      console.log(this.registerForm.value);
      
    }else{
      this.registerForm.markAllAsTouched();    }
  }

resetForm(){
  this.registerForm.reset();
}




}
