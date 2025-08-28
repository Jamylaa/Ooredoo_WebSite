import { Role } from './Role';

export interface User {
    idUser: number;
    username?: string;
    cin?: number;
    address?: string;
    email?: string;
    password?: string;
    isAdmin?: boolean;
    isPartner?: boolean;
    image?: string;
    dateOfBirth?: string;  
    firstname?: string;
    lastname?: string;
    accountLocked?:boolean;
    companyName?: string;
    role?: Role; // Un seul rôle par user
}