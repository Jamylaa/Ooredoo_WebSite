import { User } from './../models/user';
import { Component, OnInit,ElementRef,ChangeDetectorRef , ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm,FormsModule } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements AfterViewInit ,OnInit{

   user: User | null = null;
  username = '';
  password = '';
  loginErrorMsg='';
  showError = false;
  showRegisterLink = false;

  captchaCode = '';
  userCaptchaAnswer = '';
  @ViewChild('captchaCanvas') captchaCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(
    private authService: AuthenticationService,
    private router: Router,
    private cdRef: ChangeDetectorRef) {}

  ngAfterViewInit() {
    this.generateCaptcha(); // Generate CAPTCHA after the view is initialized
    this.cdRef.detectChanges();
  }

  // Generate a random string and draw it on the canvas
  generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    this.captchaCode = '';
    for (let i = 0; i < 6; i++) {
      this.captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.userCaptchaAnswer = ''; // Reset user input
    this.drawCaptcha(); // Draw the CAPTCHA on the canvas
  }
ngOnInit(): void {
    // ta logique d'init ici
    if (this.authService.isLoggedIn()) {
      this.authService.getProfile().subscribe({
        next: (user) => {
          this.showRegisterLink =!!( user && user.role && user.role.name === 'ADMIN');
        },
        error: () => {
          this.showRegisterLink = false;
        }
      });
    } else {
      this.showRegisterLink = false;
    }
  }
  // Draw the CAPTCHA text on the canvas with some distortion
  drawCaptcha() {
    const canvas = this.captchaCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set background
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw random noise lines
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`;
      ctx.stroke();   }

    // Draw the CAPTCHA text with distortion
    ctx.font = '30px Arial';
    ctx.fillStyle = '#333';
    for (let i = 0; i < this.captchaCode.length; i++) {
      ctx.save();
      ctx.translate(20 + i * 30, 40);
      ctx.rotate((Math.random() - 0.5) * 0.4); // Random rotation
      ctx.fillText(this.captchaCode[i], 0, 0);
      ctx.restore();  }
  }

  // Validate CAPTCHA
  isCaptchaValid(): boolean {
    return this.userCaptchaAnswer.toLowerCase() === this.captchaCode.toLowerCase();
  }
 
onSubmit() {
  if (!this.isCaptchaValid()) {
    this.showError = true;
    this.loginErrorMsg = 'Réponse CAPTCHA incorrecte. Veuillez réessayer.';
    this.generateCaptcha();
    return; }

  this.authService.login(this.username, this.password).subscribe({
    next: (response) => {
      localStorage.setItem('token', response.token);
      console.log('Tentative de navigation vers /back-office/forfaits');
      this.router.navigate(['/back-office/forfaits']).catch(err => {
        console.error('Erreur de navigation:', err);
      });
    },
    error: (error) => {
      this.showError = true;
      if (error.status === 333) {
        console.error('Échec de la connexion : Compte bloqué');
        this.loginErrorMsg = 'Votre compte est bloqué. Veuillez contacter le support.';
      } else {
        console.error('Échec de la connexion :', error);
        this.loginErrorMsg = 'Nom d’utilisateur ou mot de passe incorrect. Veuillez réessayer.';
      }
      this.generateCaptcha(); // Regénérer le CAPTCHA en cas d'échec
    }
  });
}

  closeError() {
    this.showError = false;
    this.loginErrorMsg = ''; }
}