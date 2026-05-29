import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private fb = inject(FormBuilder);

  private auth = inject(AuthService);

  private router = inject(Router);
  
  loginForm = this.fb.group({
    username: [''],
    password: ['']
  })

  onSubmit(){
    this.auth.login(this.loginForm.value.username!, this.loginForm.value.password!).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
        this.router.navigate(['/game']);
      },
      error: (err) => {
        console.error('Error al iniciar sesion', err);
      }
    });
  }
}
