import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { User } from 'src/app/models/user';
import { UserServiceService } from 'src/app/services/userService.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.css']
})
export class PartnersComponent implements OnInit {
  partners: User[] = [];
  private apiUrl = 'http://localhost:8061/api/users';
  filterUsername = '';
  filterEmail = '';
  filteredPartners: User[] = [];
  selectedPartner: User | null = null;
  showEditModal: boolean = false;

  constructor(private authService: AuthenticationService,
    private userservice: UserServiceService ,
    private http: HttpClient ) {}

  ngOnInit(): void {
    this.userservice.getAllUsers().subscribe(users => {
      this.partners = users.filter(u => u.role?.name === 'PARTNER');
      this.applyFilters(); });
  }

  applyFilters(): void {
    this.filteredPartners = this.partners.filter(partner =>
      (!this.filterUsername || (partner.username && partner.username.toLowerCase().includes(this.filterUsername.toLowerCase()))) &&
      (!this.filterEmail || (partner.email && partner.email.toLowerCase().includes(this.filterEmail.toLowerCase())))
    );
  }

private getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('token');
  return new HttpHeaders().set('Authorization', `Bearer ${token}`);
}

getUserByUsername(username: string): Observable<User> {
  return this.http.get<User>(`${this.apiUrl}/getbyUsername/${username}`, { headers: this.getAuthHeaders() });
}
getUserByEmail(email: string): Observable<User> {
  return this.http.get<User>(`${this.apiUrl}/getbyEmail/${email}`, { headers: this.getAuthHeaders() });
}

  updateUser(partner: User): void {
    this.selectedPartner = { ...partner };  
    this.showEditModal = true;
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedPartner = null;
  }

  savePartner(): void {
    if (this.selectedPartner) {
      this.userservice.updateUser(this.selectedPartner.idUser, this.selectedPartner).subscribe({
        next: (updated) => {
          // Mets à jour la liste locale
          const idx = this.partners.findIndex(p => p.idUser === updated.idUser);
          if (idx !== -1) this.partners[idx] = updated;
          this.partners = [...this.partners];
          this.applyFilters();
          this.closeEditModal();
        },
        error: () => alert('Erreur lors de la mise à jour')
      });
    }
  }


  deleteUser(partner: User): void {
    if (confirm('Voulez-vous vraiment supprimer ce partenaire ?')) {
      this.userservice.deleteUser(partner.idUser).subscribe({
        next: () => {
          this.partners = this.partners.filter(p => p.idUser !== partner.idUser);
          this.applyFilters();
        },
        error: (err) => alert('Erreur lors de la suppression')
      });
    }
  }

}