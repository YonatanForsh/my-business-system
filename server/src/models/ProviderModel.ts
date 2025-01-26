import mongoose, { ObjectId, Schema } from "mongoose"

export interface IProvider extends Document{
    user: ObjectId
    name: string
    phone: string
    email: string
    note: string
    transactions: {
        date: Date
        debt: number
        credit: number
        balance: number
        fromDocument: ObjectId
    } []
}

const providerSchema = new Schema<IProvider>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        validate: {
            validator: (value: string) => {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: "Invalid email format"
        }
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
                ref: 'providerDocument'
            }
        }],
        default: null
    }
})

export default mongoose.model<IProvider>('provider',providerSchema)
