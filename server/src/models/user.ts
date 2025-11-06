import { ObjectId } from 'mongodb';
import { MembershipType } from './enums.js';

export interface User {
    _id?: ObjectId;
    name: string;
    isAdmin?: boolean;
    email?: string;
    phone?: string;
    membershipType?: MembershipType;
    memberSince?: Date;
    maxBorrowLimit?: number;
    address?: string;
    active?: boolean;
}
