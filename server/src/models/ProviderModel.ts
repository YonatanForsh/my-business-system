import mongoose, { ObjectId, Schema } from "mongoose"

export interface IProvider extends Document{
    name: string
    phone: string
    email: string
    note: string
    transaction: {
        date: Date
        debt: number
        credit: number
        balance: number
        fromDocument: ObjectId
    } [] | null
}

const providerSchema = new Schema<IProvider>({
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
    transaction: {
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
