import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Role } from 'src/app/models/Role';
import { User } from 'src/app/models/user';
import { AuthenticationService } from 'src/app/services/authentication.service';
//import { UserService } from 'src/app/services/user.service';
import { UserServiceService } from 'src/app/services/userService.service';

@Component({
  selector: 'app-utilisateurs',
  templateUrl: './utilisateurs.component.html',
  styleUrls: ['./utilisateurs.component.css']
})
export class UtilisateursComponent implements OnInit {
  image: File | null = null;
  newUser: User = {
    idUser: 0,
    username: '',
    password: '',
    email: '',
    cin: undefined,
    address: '',
    firstname: '',
    lastname: '',
    role: undefined
  };
  rolesInput = '';
  filteredUsers: User[] = [];
  paginatedUsers: User[] = [];
  searchTerm = '';
  selectedRole = '';
  users: User[] = [];
  allRoles: Role[] = [];
  currentPage = 1;
  pageSize = 5;
  totalPages = 0;

  editMode = false;
  passwordGenerated: string | null = null;
  selectedUserForRole: User | null = null;
  selectedRoleIdForChange: number | null = null;
  selectedRoleId: number | null = null;

  constructor(
    private authService: AuthenticationService,
    private userService: UserServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.allRoles = [
      { idRole: 1, name: 'ADMIN' },
      { idRole: 7, name: 'CHEF_POS' },
      { idRole: 4, name: 'CHEF_REGION' },
      { idRole: 6, name: 'CHEF_SECTEUR' },
      { idRole: 5, name: 'CHEF_ZONE' },
      { idRole: 2, name: 'PARTNER' },
      { idRole: 3, name: 'VISITEUR' }
    ];
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.applyFilters();
      },
      error: () => console.error('Failed to load users')
    });
  }

  applyFilters() {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = !this.searchTerm ||
        (user.username ?? '').toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (user.email ?? '').toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesRole = !this.selectedRole ||
        (user.role && user.role.name === this.selectedRole);

      return matchesSearch && matchesRole;
    });
    this.updatePagination();
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.filteredUsers.length / this.pageSize);
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedUsers = this.filteredUsers.slice(startIndex, endIndex);
  }

  onSearchChange() {
    this.currentPage = 1;
    this.applyFilters();
  }

  onRoleChange() {
    this.currentPage = 1;
    this.applyFilters();
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  previousPage() {
    this.goToPage(this.currentPage - 1);
  }

  nextPage() {
    this.goToPage(this.currentPage + 1);
  }

  openModal(): void {
    this.editMode = false;
    this.newUser = {
      idUser: 0,
      username: '',
      password: '',
      email: '',
      cin: undefined,
      address: '',
      firstname: '',
      lastname: '',
      role: undefined
    };
    this.rolesInput = '';
    this.selectedRoleId = null;
    this.showModal();
  }

  onFileChange(event: any) {
    this.image = event.target.files[0];
  }

  generateRandomPassword(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  save() {
    // Générer un mot de passe si non fourni
    if (!this.newUser.password) {
      this.newUser.password = this.generateRandomPassword();
    }
    this.passwordGenerated = this.newUser.password;
    // Correction : assigner le rôle à partir de selectedRoleId
    if (this.selectedRoleId) {
      this.newUser.role = this.allRoles.find(r => r.idRole === Number(this.selectedRoleId));
    } else {
      this.newUser.role = undefined;
    }
    const formData = new FormData();
    formData.append('username', this.newUser.username || '');
    formData.append('password', this.newUser.password || '');
    formData.append('email', this.newUser.email || '');
    formData.append('cin', String(this.newUser.cin || ''));
    formData.append('address', this.newUser.address || '');
    formData.append('firstname', this.newUser.firstname || '');
    formData.append('lastname', this.newUser.lastname || '');
    if (this.newUser.role) {
      formData.append('role', this.newUser.role.name);
      if (this.newUser.role.name === 'PARTNER' && this.newUser.companyName) {
        formData.append('companyName', this.newUser.companyName);
      }
    }
    if (this.image) {
      formData.append('image', this.image);
    }

    if (this.editMode && this.newUser.idUser) {
      // 1. Mise à jour des infos texte
      this.userService.updateUser(this.newUser.idUser, this.newUser).subscribe({
        next: () => {
          // 2. Si une image a été sélectionnée, on l'envoie
          if (this.image) {
            const imageFormData = new FormData();
            imageFormData.append('image', this.image);
            this.userService.updateUserImage(this.newUser.idUser, imageFormData).subscribe({
      next: () => {
                this.closeModal();
                this.loadUsers();
                window.alert('Utilisateur modifié avec succès ! (image incluse)');
              },
              error: err => {
                this.closeModal();
                this.loadUsers();
                window.alert('Utilisateur modifié, mais erreur lors de l\'upload de l\'image');
              }
            });
          } else {
          this.closeModal();
          this.loadUsers();
          window.alert('Utilisateur modifié avec succès !');
          }
        },
        error: err => console.error('Modification échouée', err)
      });
    } else {
      // Mode création
      this.authService.registerFormData(formData).subscribe({
        next: () => {
          // Envoi du mail avec les identifiants après création
          if (this.newUser.email && this.newUser.username && this.newUser.password) {
            this.userService.sendUserCredentialsEmail(this.newUser.email, this.newUser.username, this.newUser.password)?.subscribe({
              next: () => {
                window.alert('Email envoyé avec succès à ' + this.newUser.email + ' !');
              },
              error: () => {
                window.alert('Erreur lors de l\'envoi de l\'email.');
              }
            });
          }
        this.closeModal();
        this.loadUsers();
        if (this.passwordGenerated) {
          window.alert('Utilisateur créé ! Mot de passe généré : ' + this.passwordGenerated);
        }
      },
      error: err => console.error('Ajout échoué', err)
    });
    }
  }

  closeModal(): void {
    this.newUser = {
      idUser: 0,
      username: '',
      password: '',
      email: '',
      cin: undefined,
      address: '',
      firstname: '',
      lastname: '',
      role: undefined
    };
    this.rolesInput = '';
    this.selectedRoleId = null;
    const modal = document.getElementById('userModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
      document.body.classList.remove('modal-open');
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) backdrop.remove();
    }
  }

  showModal(): void {
    const modal = document.getElementById('userModal');
    if (modal) {
      modal.classList.add('show');
      modal.style.display = 'block';
      document.body.classList.add('modal-open');
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop fade show';
      document.body.appendChild(backdrop);
    }
  }

  addUser(): void {
    this.openModal(); // réutilise la logique d'ajout
  }

  openEditModal(user: User): void {
    this.editMode = true;
    this.newUser = { ...user };
    this.rolesInput = user.role?.name || '';
    this.selectedRoleId = user.role?.idRole || null;
    this.showModal();
  }

  deleteUser(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.loadUsers(),
        error: () => console.error('Erreur suppression utilisateur')
      });
    }
  }

  blockUser(idUser: number) {
    this.userService.blockUser(idUser).subscribe(() => this.loadUsers());
  }

  unblockUser(idUser: number) {
    this.userService.unblockUser(idUser).subscribe(() => this.loadUsers());
  }

  copyPassword() {
    if (this.passwordGenerated) {
      navigator.clipboard.writeText(this.passwordGenerated).then(() => {
        alert('Mot de passe copié dans le presse-papier !');
      });
    }
  }

  openRoleModal(user: User) {
    this.selectedUserForRole = user;
    this.selectedRoleIdForChange = user.role?.idRole || null;
    const modal = document.getElementById('roleModal');
    if (modal) {
      modal.classList.add('show');
      modal.style.display = 'block';
      document.body.classList.add('modal-open');
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop fade show';
      document.body.appendChild(backdrop);
    }
  }

  closeRoleModal() {
    this.selectedUserForRole = null;
    this.selectedRoleIdForChange = null;
    const modal = document.getElementById('roleModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
      document.body.classList.remove('modal-open');
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) backdrop.remove();
    }
  }
changeUserRole() {
  if (
    this.selectedUserForRole &&
    this.selectedUserForRole.idUser !== undefined &&
    this.selectedRoleIdForChange !== null
  ) {
    const idRoleToFind = Number(this.selectedRoleIdForChange);
    const newRole = this.allRoles.find(r => r.idRole === idRoleToFind);

    if (newRole) {
      this.userService.assignRoleToUser(this.selectedUserForRole.idUser, newRole).subscribe({
        next: () => {
          this.closeRoleModal();
          this.loadUsers();
          alert('Rôle modifié avec succès !');
        },
        error: () => alert('Erreur lors de la modification du rôle')
      });
    }
  }
}
isPartnerRole(): boolean {
  const role = this.allRoles.find(r => r.idRole === this.selectedRoleId);
  return role?.name === 'PARTNER';}
  
}
  
  // changeUserRole() {
  //   if (this.selectedUserForRole && this.selectedUserForRole.idUser && this.selectedRoleIdForChange) {
  //     const newRole = this.allRoles.find(r => r.idRole === +this.selectedRoleIdForChange);
  //     if (newRole) {
  //       this.userService.assignRoleToUser(this.selectedUserForRole.idUser!, newRole).subscribe({
  //         next: () => {
  //           this.closeRoleModal();
  //           this.loadUsers();
  //           alert('Rôle modifié avec succès !');
  //         },
  //         error: () => alert('Erreur lors de la modification du rôle')
  //       });
  //     }
  //   }
  // }

 
