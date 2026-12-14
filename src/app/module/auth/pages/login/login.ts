import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink , Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';
import { ToastrService} from '@openng/ngx-toastr';

@Component({
  imports: [RouterLink , FormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  standalone : true,
  templateUrl: './login.html',
})
export class Login {

  private email : string = '';
  private password : string = '';
  private errorMessage : string = '';
  private loading : boolean = false;
  private toastr = inject(ToastrService);

  constructor(private authService : AuthService , private router : Router){}

  public login() : void {
    if(!this.email || !this.password){
      this.errorMessage = 'Email and password are required.';
      return;
    }
    this.loading = true;
    this.errorMessage = '';

    const loginData : LoginRequest = {
      email : this.email,
      password : this.password
    };

    this.authService.login(loginData).subscribe({
      next : (response) => {
        this.loading = false;
        this.toastr.success(response.message , 'Login Successful');
        this.router.navigate(['/dashboard']);
      },
      error : (error)=> {
        this.loading = false;
        this.toastr.error(error.error.message || 'Login failed');
      }
    })
    
  }
}
