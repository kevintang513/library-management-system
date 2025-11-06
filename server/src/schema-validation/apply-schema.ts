import '../load-env-vars.js';
import { connectToDatabase, databases } from '../database.js';

const { DATABASE_URI } = process.env;

console.log('Connecting to MongoDB Atlas...');
await connectToDatabase(DATABASE_URI);
const db = databases.library;
console.log('Connected!\n');

const results = [];

const userSchema = {
    bsonType: 'object',
    required: ['name'],
    properties: {
        name: {
            bsonType: 'string',
            minLength: 1,
            maxLength: 200,
            description: 'must be a string and is required'
        },
        isAdmin: {
            bsonType: 'bool',
            description: 'must be a boolean'
        },
        email: {
            bsonType: 'string',
            pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
            description: 'must be a valid email address if provided'
        },
        phone: {
            bsonType: 'string',
            pattern: '^\\+?[1-9]\\d{1,14}$',
            description: 'must be a valid phone number if provided'
        },
        membershipType: {
            bsonType: 'string',
            enum: ['Standard', 'Premium', 'Student', 'Senior', 'Faculty'],
            description: 'must be one of the valid membership types'
        },
        memberSince: {
            bsonType: 'date',
            description: 'must be a date'
        },
        maxBorrowLimit: {
            bsonType: 'int',
            minimum: 1,
            maximum: 50,
            description: 'must be an integer between 1 and 50'
        },
        address: {
            bsonType: 'string',
            description: 'user address as string'
        },
        active: {
            bsonType: 'bool',
            description: 'must be a boolean indicating if user is active'
        }
    }
};

console.log('Applying schema validation for users...');
const resultUsers = await db.command({
    collMod: 'users',
    validator: {
        $jsonSchema: userSchema
    },
    validationLevel: 'strict',
    validationAction: 'error'
});

results.push(resultUsers);

const authorSchema = {
    bsonType: 'object',
    required: ['name', 'sanitizedName', 'aliases', 'books'],
    properties: {
        name: {
            bsonType: 'string',
            minLength: 1,
            maxLength: 200,
            description: 'must be a string and is required'
        },
        sanitizedName: {
            bsonType: 'string',
            description: 'must be a string and is required'
        },
        aliases: {
            bsonType: 'array',
            maxItems: 20,
            items: {
                bsonType: 'string'
            },
            description: 'must be an array of strings'
        },
        bio: {
            bsonType: 'string',
            maxLength: 10000,
            description: 'author biography'
        },
        books: {
            bsonType: 'array',
            items: {
                bsonType: 'string'
            },
            description: 'must be an array of book ISBNs'
        },
        birthYear: {
            bsonType: 'int',
            minimum: 1000,
            maximum: 2100,
            description: 'must be a valid year'
        },
        nationality: {
            bsonType: 'string',
            maxLength: 100,
            description: 'author nationality'
        },
        website: {
            bsonType: 'string',
            pattern: '^https?://.*',
            description: 'must be a valid URL'
        },
        awards: {
            bsonType: 'array',
            maxItems: 50,
            items: {
                bsonType: 'string'
            },
            description: 'must be an array of award names'
        }
    }
};

console.log('Applying schema validation for authors...');
const resultAuthors = await db.command({
    collMod: 'authors',
    validator: {
        $jsonSchema: authorSchema
    },
    validationLevel: 'strict',
    validationAction: 'error'
});

results.push(resultAuthors);

const bookSchema = {
    bsonType: 'object',
    required: ['_id', 'title', 'totalInventory', 'available', 'attributes', 'reviews'],
    properties: {
        _id: {
            bsonType: 'string',
            pattern: '^[0-9]{10}([0-9]{3})?$',
            description: 'must be a valid ISBN'
        },
        title: {
            bsonType: 'string',
            minLength: 1,
            maxLength: 500,
            description: 'must be a string'
        },
        year: {
            bsonType: 'int',
            minimum: 1000,
            maximum: 2100,
            description: 'must be a valid year'
        },
        cover: {
            bsonType: 'string',
            pattern: '^https?://.*\\.(jpg|jpeg|png|gif|webp)$',
            description: 'must be a valid image URL'
        },
        genres: {
            bsonType: 'array',
            maxItems: 10,
            items: {
                bsonType: 'string'
            },
            description: 'must be an array of genre strings'
        },
        pages: {
            bsonType: 'int',
            minimum: 1,
            maximum: 10000,
            description: 'must be a positive integer'
        },
        synopsis: {
            bsonType: 'string',
            maxLength: 5000,
            description: 'book synopsis'
        },
        publisher: {
            bsonType: 'string',
            description: 'publisher name'
        },
        longTitle: {
            bsonType: 'string',
            description: 'extended title'
        },
        language: {
            bsonType: 'string',
            pattern: '^[a-z]{2}$',
            description: 'must be a 2-letter language code'
        },
        binding: {
            bsonType: 'string',
            enum: ['Hardcover', 'Paperback', 'Mass Market Paperback', 'Spiral-bound', 'Leather Bound'],
            description: 'must be a valid binding type'
        },
        totalInventory: {
            bsonType: 'int',
            minimum: 0,
            maximum: 1000,
            description: 'must be a non-negative integer'
        },
        available: {
            bsonType: 'int',
            minimum: 0,
            description: 'must be a non-negative integer'
        },
        authors: {
            bsonType: 'array',
            items: {
                bsonType: 'object',
                required: ['_id', 'name'],
                properties: {
                    _id: {
                        bsonType: 'objectId'
                    },
                    name: {
                        bsonType: 'string'
                    }
                }
            }
        },
        attributes: {
            bsonType: 'array',
            items: {
                bsonType: 'object',
                required: ['key', 'value'],
                properties: {
                    key: {
                        bsonType: 'string'
                    },
                    value: {
                        bsonType: 'string'
                    }
                }
            }
        },
        reviews: {
            bsonType: 'array',
            maxItems: 10,
            items: {
                bsonType: 'object',
                required: ['text', 'name', 'timestamp'],
                properties: {
                    text: {
                        bsonType: 'string'
                    },
                    name: {
                        bsonType: 'string'
                    },
                    rating: {
                        bsonType: 'int',
                        minimum: 1,
                        maximum: 5
                    },
                    timestamp: {
                        bsonType: 'long'
                    }
                }
            }
        },
        bookOfTheMonth: {
            bsonType: 'bool'
        },
        edition: {
            bsonType: 'string',
            maxLength: 100,
            description: 'edition information'
        },
        condition: {
            bsonType: 'string',
            enum: ['New', 'Like New', 'Very Good', 'Good', 'Fair', 'Poor'],
            description: 'physical condition of the book'
        },
        location: {
            bsonType: 'object',
            required: ['section', 'shelf'],
            properties: {
                section: {
                    bsonType: 'string'
                },
                shelf: {
                    bsonType: 'string'
                },
                position: {
                    bsonType: 'int'
                }
            }
        },
        acquisitionDate: {
            bsonType: 'date',
            description: 'date book was acquired'
        },
        price: {
            bsonType: ['int', 'double'],
            minimum: 0,
            maximum: 10000,
            description: 'purchase or replacement price'
        },
        tags: {
            bsonType: 'array',
            maxItems: 20,
            items: {
                bsonType: 'string'
            },
            description: 'custom tags for categorization'
        }
    }
};

console.log('Applying schema validation for books...');
const resultBooks = await db.command({
    collMod: 'books',
    validator: {
        $jsonSchema: bookSchema
    },
    validationLevel: 'strict',
    validationAction: 'error'
});

results.push(resultBooks);

const reviewSchema = {
    bsonType: 'object',
    required: ['text', 'name', 'timestamp', 'bookId'],
    properties: {
        text: {
            bsonType: 'string',
            minLength: 10,
            maxLength: 5000,
            description: 'review text content'
        },
        name: {
            bsonType: 'string',
            minLength: 1,
            maxLength: 200,
            description: 'reviewer name'
        },
        rating: {
            bsonType: 'int',
            minimum: 1,
            maximum: 5,
            description: 'numeric rating between 1 and 5'
        },
        timestamp: {
            bsonType: 'long',
            minimum: 0,
            description: 'unix timestamp'
        },
        bookId: {
            bsonType: 'string',
            description: 'reference to book ISBN'
        },
        userId: {
            bsonType: 'objectId',
            description: 'reference to user who wrote review'
        },
        verified: {
            bsonType: 'bool',
            description: 'whether review is from verified borrower'
        },
        helpful: {
            bsonType: 'int',
            minimum: 0,
            description: 'number of helpful votes'
        },
        status: {
            bsonType: 'string',
            enum: ['Pending', 'Approved', 'Rejected', 'Flagged'],
            description: 'review moderation status'
        },
        sentiment: {
            bsonType: 'string',
            enum: ['Positive', 'Neutral', 'Negative'],
            description: 'sentiment analysis result'
        }
    }
};

console.log('Applying schema validation for reviews...');
const resultReviews = await db.command({
    collMod: 'reviews',
    validator: {
        $jsonSchema: reviewSchema
    },
    validationLevel: 'strict',
    validationAction: 'error'
});

results.push(resultReviews);

const issueDetailSchema = {
    bsonType: 'object',
    required: ['_id', 'recordType', 'book', 'user'],
    properties: {
        _id: {
            bsonType: 'string',
            pattern: '^[a-f0-9]{24}_[a-f0-9]{24}$',
            description: 'composite key userId_objectId'
        },
        recordType: {
            bsonType: 'string',
            enum: ['R', 'B'],
            description: 'R for Reservation, B for BorrowedBook'
        },
        book: {
            bsonType: 'object',
            required: ['_id', 'title'],
            properties: {
                _id: {
                    bsonType: 'string'
                },
                title: {
                    bsonType: 'string'
                }
            }
        },
        user: {
            bsonType: 'object',
            required: ['_id', 'name'],
            properties: {
                _id: {
                    bsonType: 'objectId'
                },
                name: {
                    bsonType: 'string'
                }
            }
        },
        borrowDate: {
            bsonType: 'date',
            description: 'date when book was borrowed (BorrowedBook only)'
        },
        dueDate: {
            bsonType: 'date',
            description: 'date when book is due (BorrowedBook only)'
        },
        returnedDate: {
            bsonType: 'date',
            description: 'date when book was returned (BorrowedBook only)'
        },
        returned: {
            bsonType: 'bool',
            description: 'return status flag (BorrowedBook only)'
        },
        expirationDate: {
            bsonType: 'date',
            description: 'reservation expiration date (Reservation only)'
        },
        renewalCount: {
            bsonType: 'int',
            minimum: 0,
            maximum: 5,
            description: 'number of renewals (BorrowedBook only)'
        },
        lateFee: {
            bsonType: ['int', 'double'],
            minimum: 0,
            maximum: 1000,
            description: 'late fee amount in dollars'
        },
        notes: {
            bsonType: 'string',
            maxLength: 1000,
            description: 'administrative notes'
        },
        notificationSent: {
            bsonType: 'bool',
            description: 'whether reminder notification has been sent'
        }
    }
};

console.log('Applying schema validation for issueDetails...');
const resultIssueDetails = await db.command({
    collMod: 'issueDetails',
    validator: {
        $jsonSchema: issueDetailSchema
    },
    validationLevel: 'strict',
    validationAction: 'error'
});

results.push(resultIssueDetails);


const isStatusInvalid = (r) => r.ok!== 1;
if (results.some(isStatusInvalid)) {
    console.log(results);
    console.error('Failed to enable schema validation!');
    process.exit(1);
} else {
    console.log('Schema validation enabled!');
    process.exit(0);
}
