import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router , RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastrService} from '@openng/ngx-toastr';


@Component({
  imports: [FormsModule , RouterLink],
  standalone : true,
  selector: 'app-reset-password',
  styleUrl: './reset-password.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
    private username : string = '';
    private otp : string = '';
    private newPassword = '';
    private confirmPassword = '';
    
    private step : 'username' | 'otp' | 'password' = 'username';

    private resetToken : string = '';
    private loading : boolean = false;
    private errorMessage : string = '';
    private successMessage : string = '';

    constructor(private authService : AuthService , private router : Router , private toastr : ToastrService){}


    public requestOtp(): void{
      if(!this.username.trim()){
        this.errorMessage = 'Please Enter Your Username';
        this.toastr.error('All Field are Required');
        return;
      }
      this.loading = true;
      this.errorMessage = '';
      this.authService.requestResetOtp(this.username.trim()).subscribe({
        next : (response) =>{
          this.loading = false;
          this.toastr.success(response.message);
          this.step = 'otp';
        },error : (error) =>{
          this.loading = false;
          this.toastr.error(error.error?.message || 'Unable to Process request')
        }
      });
    }

    public verifyOtp() : void {
      if(!/^\d{6}$/.test(this.otp)){
        this.errorMessage = 'Enter a valid 6-digit OTP';
        return;
      }
      this.loading = true;
      this.errorMessage = '';
      this.authService.verifyRequestOtp(this.username.trim() , this.otp).subscribe({
        next : (response) => {
          this.loading = false;
          this.resetToken = response.resetToken;
          this.toastr.success('OTP verified Successfully');
          this.step = 'password';
        },
        error : (error) =>{
          this.loading = false;
          this.toastr.error(error.error?.message);
        }
      });
    }

    public updatePassword() : void {
      if(this.newPassword.length < 8){
        this.errorMessage = 'Password must be at least 8 characters';
        return;
      }
      if (this.newPassword !== this.confirmPassword) {
        this.errorMessage = 'Passwords do not match';
        return;
      }
      if (!this.resetToken) {
        this.errorMessage = 'Please verify your OTP again';
        return;
      }
      this.loading = true;
      this.errorMessage = '';
      this.authService.resetPassword(this.resetToken, this.newPassword).subscribe({
        next : (response) => {
          this.loading = false;
          this.toastr.success(response.message);
          setTimeout(() => {
            this.router.navigate(['/auth/login']);
          }, 1500);
        }, 
        error : (error) => {
          this.loading = false;
          this.toastr.error(error.error?.message);
        }
      });
    }

    public goBack() : void {
      this.errorMessage ='';
      this.successMessage = '';

    if (this.step === 'otp') {
      this.step = 'username';
      this.otp = '';
     } 
    else if (this.step === 'password') {
      this.step = 'otp';
      this.resetToken = '';
      this.newPassword = '';
      this.confirmPassword = '';
     }
    }
}
