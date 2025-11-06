import { ObjectId } from 'mongodb';
import { ReviewStatus, ReviewSentiment } from './enums.js';

export interface Review {
    _id: ObjectId;
    text: string;
    name: string;
    rating?: number;
    timestamp: number;

    /**
     * Reference to the book collection.
     */
    bookId: string;

    userId?: ObjectId;
    verified?: boolean;
    helpful?: number;
    status?: ReviewStatus;
    sentiment?: ReviewSentiment;
}
