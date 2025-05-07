import mongoose, { ObjectId, Schema } from "mongoose"

export interface IPerson extends Document{
    user: ObjectId
    role: string
    name: string
    phone: string
    email: string
    address: string
    note: string
    transactions: ITransaction []
};

export interface ITransaction {
    date: Date
    debt: number
    credit: number
    balance: number
    fromDocument: ObjectId
};

const personSchema = new Schema<IPerson>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    role: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: false,
        default: null,
        validate: {
            validator: (value: string) => {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: "Invalid email format"
        }
    },
    address: {
        type: String
    },
    note: {
        type: String,
        required: false
    },
    transactions: {
        type: [{
            date: Date,
            debt: Number,
            credit: Number,
            balance: Number,
            fromDocument: {
                type: Schema.Types.ObjectId,
                ref: 'documents',
            }
        }],
        default: []
    }
})

export default mongoose.model<IPerson>('person',personSchema)
