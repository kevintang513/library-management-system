import { MembershipType } from './enums';

export interface User {
    _id: string;
    name: string;
    isAdmin: boolean;
    email?: string;
    address?: string;
    phone?: string;
    membershipType?: MembershipType;
    memberSince?: string;
    maxBorrowLimit?: number;
    active?: boolean;
}
